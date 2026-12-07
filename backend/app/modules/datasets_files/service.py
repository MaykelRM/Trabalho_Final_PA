import json
import shutil
import uuid
from uuid import UUID
from fastapi import HTTPException, UploadFile
from sqlalchemy import String, cast, func, or_
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, aliased
from app.shared.models import DatasetFileModel, DatasetModel, FileModel
from .constants import (
    ACTION_LABEL_REQUIRED,
    DATASET_NOT_FOUND,
    LINK_NOT_FOUND,
    PASTA_UPLOADS,
    VIDEO_EXTS,
)
from .schemas import DatasetFileCreate
from sqlalchemy import func


def cadastrar_amostras_service(
    target_dataset_id: str,
    action_label: str,
    reused_classes: str,
    resolutions: list[str],
    files: list[UploadFile],
    db: Session,
) -> dict:
    """
    Processa o envio completo da tela 'Cadastrar Amostras':
    1. Salva os novos arquivos fisicamente em `uploads/`, cria registros em `files`
       e os vincula ao dataset de destino na classe informada com `is_primary=True`.
    2. Importa referências de arquivos pertencentes a classes de outros datasets
       para dentro da nova classe no dataset de destino com `is_primary=False`,
       sem duplicar arquivos físicos nem gerar chaves duplicadas no mesmo lote.
    """
    dataset_destino = (
        db.query(DatasetModel).filter(DatasetModel.id == target_dataset_id).first()
    )
    if not dataset_destino:
        raise HTTPException(status_code=404, detail=DATASET_NOT_FOUND)

    nova_classe = action_label.strip()
    if not nova_classe:
        raise HTTPException(status_code=400, detail=ACTION_LABEL_REQUIRED)

    # 1. Processa novos arquivos enviados (is_primary = True)
    for index, upload in enumerate(files):
        if not upload.filename:
            continue

        ext = upload.filename.split(".")[-1].lower()
        file_id = str(uuid.uuid4())
        caminho_relativo = f"uploads/{file_id}.{ext}"
        caminho_absoluto = PASTA_UPLOADS / f"{file_id}.{ext}"

        # Grava o arquivo físico no disco com nome UUID único
        with caminho_absoluto.open("wb") as buffer:
            shutil.copyfileobj(upload.file, buffer)

        tipo_midia = "video" if ext in VIDEO_EXTS else "image"
        resolucao = resolutions[index] if index < len(resolutions) else "Desconhecida"

        novo_file = FileModel(
            id_file=file_id,
            file_name=upload.filename,
            file_path=caminho_relativo,
            file_type=tipo_midia,
            file_format=ext,
            file_resolution=resolucao,
        )
        db.add(novo_file)
        db.flush()

        vinculo = DatasetFileModel(
            dataset_id_FK=target_dataset_id,
            file_id_FK=file_id,
            action_label=nova_classe,
            is_primary=True,
        )
        db.add(vinculo)

    # 2. Processa classes reaproveitadas de outros datasets (is_primary = False)
    classes_lista = json.loads(reused_classes)
    # Conjunto em memória para evitar inserir o mesmo arquivo duas vezes na mesma transação
    arquivos_na_sessao: set[str] = set()

    for item in classes_lista:
        origem_id = item["source_dataset_id"]
        classe_origem = item["action_label"]

        vinculos_origem = (
            db.query(DatasetFileModel)
            .filter(
                DatasetFileModel.dataset_id_FK == origem_id,
                DatasetFileModel.action_label == classe_origem,
            )
            .all()
        )

        for v in vinculos_origem:
            # Ignora se o arquivo já foi enfileirado neste mesmo envio
            if v.file_id_FK in arquivos_na_sessao:
                continue

            # Ignora se o arquivo já existia anteriormente no dataset de destino
            ja_vinculado = (
                db.query(DatasetFileModel)
                .filter(
                    DatasetFileModel.dataset_id_FK == target_dataset_id,
                    DatasetFileModel.file_id_FK == v.file_id_FK,
                )
                .first()
            )
            if not ja_vinculado:
                db.add(
                    DatasetFileModel(
                        dataset_id_FK=target_dataset_id,
                        file_id_FK=v.file_id_FK,
                        action_label=nova_classe,
                        is_primary=False,
                    )
                )
                arquivos_na_sessao.add(v.file_id_FK)

    db.commit()
    return {"message": "Amostras vinculadas com sucesso."}


def listar_arquivos_do_dataset_service(
    dataset_id: UUID,
    db: Session,
    page: int = 1,
    limit: int = 6,
    search: str | None = None,
    class_name: str | None = None,
    file_type: str | None = None,
    only_reused: bool = False,
    sort: str = "NAME_ASC",
) -> dict:
    """
    Lista todos os arquivos vinculados a um dataset e identifica qual é o
    dataset primário (original) de cada arquivo através de um auto-join
    na tabela associativa `dataset_file`.
    """

    VinculoAtual = aliased(DatasetFileModel)
    VinculoPrimario = aliased(DatasetFileModel)
    DatasetOriginal = aliased(DatasetModel)

    filtros = [VinculoAtual.dataset_id_FK == str(dataset_id)]

    if class_name:
        filtros.append(VinculoAtual.action_label == class_name)
    if file_type:
        filtros.append(FileModel.file_type == file_type)
    if only_reused:
        filtros.append(VinculoAtual.is_primary.is_(False))

    termo = (search or "").strip()
    if termo:
        # autoescape trata % e _ digitados pelo usuário como texto comum
        filtros.append(
            or_(
                FileModel.file_name.icontains(termo, autoescape=True),
                VinculoAtual.action_label.icontains(termo, autoescape=True),
                cast(FileModel.id_file, String).icontains(termo, autoescape=True),
            )
        )

    # A contagem usa os mesmos filtros da listagem
    total_arquivos = (
        db.query(func.count(FileModel.id_file))
        .join(VinculoAtual, FileModel.id_file == VinculoAtual.file_id_FK)
        .filter(*filtros)
        .scalar()
        or 0
    )
    total_paginas = (total_arquivos + limit - 1) // limit

    ordenacoes = {
        "RECENT": [VinculoAtual.create_at.desc()],
        "NAME_ASC": [FileModel.file_name.asc()],
        "CLASS_ASC": [VinculoAtual.action_label.asc(), FileModel.file_name.asc()],
    }

    resultados = (
        db.query(
            FileModel.id_file.label("file_id"),
            FileModel.file_name,
            FileModel.file_path,
            FileModel.file_type,
            FileModel.file_format,
            FileModel.file_resolution,
            VinculoAtual.action_label,
            VinculoAtual.is_primary,
            DatasetOriginal.id.label("primary_dataset_id"),
            DatasetOriginal.name.label("primary_dataset_name"),
        )
        .join(VinculoAtual, FileModel.id_file == VinculoAtual.file_id_FK)
        .outerjoin(
            VinculoPrimario,
            (VinculoPrimario.file_id_FK == FileModel.id_file)
            & (VinculoPrimario.is_primary.is_(True)),
        )
        .outerjoin(DatasetOriginal, DatasetOriginal.id == VinculoPrimario.dataset_id_FK)
        .filter(*filtros)
        # id_file desempata, para nenhum item repetir ou sumir entre páginas
        .order_by(*ordenacoes[sort], FileModel.id_file.asc())
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    return {
        "page": page,
        "limite": limit,
        "total_paginas": total_paginas,
        "total_arquivos": total_arquivos,
        "datasetFiles": [dict(row._mapping) for row in resultados],
    }


def criar_vinculo_service(dados: DatasetFileCreate, db: Session) -> DatasetFileModel:
    """Cria manualmente um vínculo único entre um dataset e um arquivo."""
    novo = DatasetFileModel(
        dataset_id_FK=str(dados.dataset_id_FK),
        file_id_FK=str(dados.file_id_FK),
        action_label=dados.action_label,
        is_primary=dados.is_primary,
    )
    try:
        db.add(novo)
        db.commit()
        db.refresh(novo)
        return novo
    except IntegrityError as erro:
        db.rollback()
        raise HTTPException(status_code=409, detail=f"Erro ao vincular arquivo: {erro}")


def listar_vinculos_service(db: Session) -> list[DatasetFileModel]:
    """Retorna todos os registros da tabela associativa `dataset_file`."""
    return db.query(DatasetFileModel).all()


def atualizar_vinculo_service(
    dataset_id: UUID, file_id: UUID, dados: DatasetFileCreate, db: Session
) -> DatasetFileModel:
    """Atualiza a classe de ação ou flag primária de um vínculo específico."""
    vinculo = (
        db.query(DatasetFileModel)
        .filter(
            DatasetFileModel.dataset_id_FK == str(dataset_id),
            DatasetFileModel.file_id_FK == str(file_id),
        )
        .first()
    )
    if not vinculo:
        raise HTTPException(status_code=404, detail=LINK_NOT_FOUND)

    vinculo.action_label = dados.action_label
    vinculo.is_primary = dados.is_primary

    db.commit()
    db.refresh(vinculo)
    return vinculo


def deletar_vinculo_service(dataset_id: UUID, file_id: UUID, db: Session) -> None:
    """Remove o vínculo entre um dataset e um arquivo sem apagar o arquivo físico."""
    vinculo = (
        db.query(DatasetFileModel)
        .filter(
            DatasetFileModel.dataset_id_FK == str(dataset_id),
            DatasetFileModel.file_id_FK == str(file_id),
        )
        .first()
    )
    if not vinculo:
        raise HTTPException(status_code=404, detail=LINK_NOT_FOUND)

    db.delete(vinculo)
    db.commit()
