from uuid import UUID
from fastapi import HTTPException
from sqlalchemy import func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.shared.models import DatasetFileModel, DatasetModel, FileModel
from .constants import DATASET_NOT_FOUND, License, DatasetOrder
from .schemas import (
    ClassSummary,
    DatasetCreate,
    DatasetDetailResponse,
    DatasetSummary,
    DatasetUpdate,
)
from app.modules.file.constants import file_Type


def criar_dataset_service(dataset: DatasetCreate, db: Session) -> DatasetDetailResponse:
    """
    Cria um novo dataset no banco de dados.
    Por regra de negócio, todo dataset nasce com `has_videos=False` e `has_images=False`,
    sendo atualizados apenas quando amostras reais são vinculadas a ele.
    """
    novo_dataset = DatasetModel(
        name=dataset.name,
        description=dataset.description,
        origin=dataset.origin,
        license=dataset.license.value,
        has_videos=False,
        has_images=False,
    )

    try:
        db.add(novo_dataset)
        db.commit()
        db.refresh(novo_dataset)
        return DatasetDetailResponse.model_validate(novo_dataset)
    except IntegrityError as erro:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail=f"Não foi possível cadastrar o dataset: {erro}",
        )


def listar_datasets_service(db: Session, page: int = 1, limit: int =10, nome: str | None = None, dataset_id: UUID | None = None, license: License | None = None, file_type: str | None = None, classe: str | None = None, order_by: DatasetOrder = DatasetOrder.RECENT) -> dict:
    """
    Retorna o panorama geral de todos os datasets cadastrados, incluindo
    contadores globais (total de datasets, amostras, classes, vídeos e imagens)
    e o resumo individual de cada dataset.
    """

    query = db.query(DatasetModel)

    """ Filtrar por nome """
    if nome:
        query = query.filter(DatasetModel.name.ilike(f"%{nome}%"))

    """ Filtrar por ID """
    if dataset_id:
        query = query.filter(DatasetModel.id == str(dataset_id))

    """ Filtrar por Licensa """
    if license:
        query = query.filter(DatasetModel.license == license.value)

    """ Filtrar por Tipo """
    if file_type:
        query = (
            query
            .join(DatasetFileModel, DatasetFileModel.dataset_id_FK == DatasetModel.id)
            .join(FileModel, FileModel.id_file == DatasetFileModel.file_id_FK)
            .filter(FileModel.file_type == file_type.value)
            .distinct()
    )   

    if classe:
        query = (
        query
        .join(
            DatasetFileModel,
            DatasetFileModel.dataset_id_FK == DatasetModel.id
        )
        .filter(DatasetFileModel.action_label.ilike(f"%{classe}%"))
        .distinct()
            )
    total_datasets = query.count()

    if order_by == DatasetOrder.RECENT:
        query = query.order_by(DatasetModel.created_at.desc())

    elif order_by == DatasetOrder.OLDEST:
        query = query.order_by(DatasetModel.created_at.asc())

    elif order_by == DatasetOrder.ALPHABETICAL:
        query = query.order_by(DatasetModel.name.asc())

    offset = (page - 1)*limit
    datasets = query.offset(offset).limit(limit).all()


    total_pages = (total_datasets + limit - 1) // limit
    total_samples_geral = db.query(func.count(DatasetFileModel.file_id_FK)).scalar() or 0
    total_classes_geral = (
        db.query(func.count(func.distinct(DatasetFileModel.action_label))).scalar() or 0
    )

    # Conta o total de vínculos que apontam para arquivos do tipo 'video'
    total_videos_geral = (
        db.query(func.count(DatasetFileModel.file_id_FK))
        .join(FileModel, DatasetFileModel.file_id_FK == FileModel.id_file)
        .filter(FileModel.file_type == "video")
        .scalar()
        or 0
    )

    # Conta o total de vínculos que apontam para arquivos do tipo 'image'
    total_images_geral = (
        db.query(func.count(DatasetFileModel.file_id_FK))
        .join(FileModel, DatasetFileModel.file_id_FK == FileModel.id_file)
        .filter(FileModel.file_type == "image")
        .scalar()
        or 0
    )

    lista_formatada: list[DatasetSummary] = []

    for ds in datasets:
        # Calcula o total de amostras e classes distintas pertencentes a este dataset
        amostras_ds = (
            db.query(func.count(DatasetFileModel.file_id_FK))
            .filter(DatasetFileModel.dataset_id_FK == ds.id)
            .scalar()
            or 0
        )
        classes_ds = (
            db.query(func.count(func.distinct(DatasetFileModel.action_label)))
            .filter(DatasetFileModel.dataset_id_FK == ds.id)
            .scalar()
            or 0
        )

        item = DatasetSummary.model_validate(ds)
        item.total_samples = amostras_ds
        item.total_classes = classes_ds
        lista_formatada.append(item)


    return {
        "total_datasets": total_datasets,
        "total_samples": total_samples_geral,
        "total_classes": total_classes_geral,
        "total_videos": total_videos_geral,
        "total_images": total_images_geral,
        "pagina": page,
        "limite": limit,
        "total_paginas": total_pages,
        "datasets": lista_formatada,
    }


def buscar_dataset_service(dataset_id: UUID, db: Session) -> DatasetDetailResponse:
    """
    Busca os detalhes completos de um dataset específico pelo seu UUID,
    agrupando suas classes com a contagem de amostras de cada uma, além de
    calcular totais de vídeos, imagens e amostras reaproveitadas (is_primary=False).
    """
    ds_id = str(dataset_id)
    dataset = db.query(DatasetModel).filter(DatasetModel.id == ds_id).first()

    if not dataset:
        raise HTTPException(status_code=404, detail=DATASET_NOT_FOUND)

    # Agrupa os arquivos vinculados por rótulo de ação (action_label)
    classes_query = (
        db.query(
            DatasetFileModel.action_label.label("name"),
            func.count(DatasetFileModel.file_id_FK).label("total_samples"),
        )
        .filter(DatasetFileModel.dataset_id_FK == ds_id)
        .group_by(DatasetFileModel.action_label)
        .order_by(DatasetFileModel.action_label.asc())
        .all()
    )

    classes = [
        ClassSummary(name=row.name, total_samples=row.total_samples)
        for row in classes_query
    ]
    total_samples = sum(c.total_samples for c in classes)

    total_videos = (
        db.query(func.count(DatasetFileModel.file_id_FK))
        .join(FileModel, DatasetFileModel.file_id_FK == FileModel.id_file)
        .filter(DatasetFileModel.dataset_id_FK == ds_id, FileModel.file_type == "video")
        .scalar()
        or 0
    )

    total_images = (
        db.query(func.count(DatasetFileModel.file_id_FK))
        .join(FileModel, DatasetFileModel.file_id_FK == FileModel.id_file)
        .filter(DatasetFileModel.dataset_id_FK == ds_id, FileModel.file_type == "image")
        .scalar()
        or 0
    )

    # Conta quantos arquivos deste dataset vieram por reaproveitamento de outros datasets
    reused_samples = (
        db.query(func.count(DatasetFileModel.file_id_FK))
        .filter(DatasetFileModel.dataset_id_FK == ds_id, DatasetFileModel.is_primary == False)
        .scalar()
        or 0
    )

    resposta = DatasetDetailResponse.model_validate(dataset)
    resposta.total_samples = total_samples
    resposta.total_videos = total_videos
    resposta.total_images = total_images
    resposta.reused_samples = reused_samples
    resposta.classes = classes

    return resposta


def atualizar_dataset_service(
    dataset_id: UUID, dados: DatasetUpdate, db: Session
) -> DatasetDetailResponse:
    """
    Atualiza todos os metadados e flags de mídia (has_videos / has_images)
    de um dataset existente via requisição PUT completa.
    """
    ds_id = str(dataset_id)
    dataset = db.query(DatasetModel).filter(DatasetModel.id == ds_id).first()

    if not dataset:
        raise HTTPException(status_code=404, detail=DATASET_NOT_FOUND)

    dataset.name = dados.name
    dataset.description = dados.description
    dataset.origin = dados.origin
    dataset.license = dados.license.value
    dataset.has_videos = dados.has_videos
    dataset.has_images = dados.has_images

    try:
        db.commit()
        db.refresh(dataset)
        return buscar_dataset_service(dataset_id, db)
    except IntegrityError as erro:
        db.rollback()
        raise HTTPException(status_code=409, detail=f"Erro ao atualizar dataset: {erro}")


def deletar_dataset_service(dataset_id: UUID, db: Session) -> None:
    """
    Remove um dataset do banco de dados. Os vínculos associados na tabela
    `dataset_file` são removidos automaticamente via `ON DELETE CASCADE`.
    """
    dataset = db.query(DatasetModel).filter(DatasetModel.id == str(dataset_id)).first()

    if not dataset:
        raise HTTPException(status_code=404, detail=DATASET_NOT_FOUND)

    db.delete(dataset)
    db.commit()
