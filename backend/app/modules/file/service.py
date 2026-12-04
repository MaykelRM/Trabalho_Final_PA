from uuid import UUID
from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.shared.models import FileModel
from .constants import FILE_NOT_FOUND, FileOrder
from .schemas import FileCreate, FileResponse


def adicionar_file_service(file: FileCreate, db: Session) -> FileModel:
    """
    Registra manualmente os metadados de um arquivo físico (vídeo ou imagem)
    na tabela `files`.
    """
    novo_arquivo = FileModel(
        file_name=file.file_name,
        file_path=file.file_path,
        file_type=file.file_type.value,
        file_format=file.file_format,
        file_resolution=file.file_resolution,
    )

    try:
        db.add(novo_arquivo)
        db.commit()
        db.refresh(novo_arquivo)
        return novo_arquivo
    except IntegrityError as erro:
        db.rollback()
        raise HTTPException(status_code=409, detail=f"Erro ao cadastrar arquivo: {erro}")


def listar_files_service(db: Session, page: int = 1, limit: int =10, file_name: str | None = None, id_file: UUID | None = None, file_type: str | None = None, order_by: FileOrder = FileOrder.RECENT) -> dict:
    """Retorna todos os arquivos cadastrados no acervo."""
    query = db.query(FileModel)

    total_amostras = query.count()    
    total_pages = (total_amostras + limit - 1) // limit
    offset = (page - 1)*limit

    if file_name:
        query = query.filter(FileModel.file_name.ilike(f"%{file_name}%"))

    """ Filtrar por ID """
    if id_file:
        query = query.filter(FileModel.id_file == str(id_file))

    if file_type:
        query = query.filter(FileModel.file_type == file_type.value)

    if order_by == FileOrder.RECENT:
            query = query.order_by(FileModel.create_at.desc())
    
    elif order_by == FileOrder.OLDEST:
        query = query.order_by(FileModel.create_at.asc())
    
    elif order_by == FileOrder.ALPHABETICAL:
        query = query.order_by(FileModel.file_name.asc())

    arquivos = (query
            .order_by(FileModel.create_at.desc())
            .offset(offset)
            .limit(limit)
            .all()
    )

    lista_formatada = [
        FileResponse.model_validate(arquivo)
        for arquivo in arquivos
    ]

    return {
            "page": page,
            "limit": limit,
            "total_paginas": total_pages,
            "total_amostras": total_amostras,
            "listaDeArquivos": lista_formatada,
        }


def buscar_file_service(file_id: UUID, db: Session) -> FileModel:
    """Busca um arquivo específico pelo seu UUID ou lança erro 404."""
    arquivo = db.query(FileModel).filter(FileModel.id_file == str(file_id)).first()
    if not arquivo:
        raise HTTPException(status_code=404, detail=FILE_NOT_FOUND)
    return arquivo


def atualizar_file_service(file_id: UUID, dados: FileCreate, db: Session) -> FileModel:
    """Atualiza os metadados de um arquivo existente via PUT."""
    arquivo = buscar_file_service(file_id, db)

    arquivo.file_name = dados.file_name
    arquivo.file_path = dados.file_path
    arquivo.file_type = dados.file_type.value
    arquivo.file_format = dados.file_format
    arquivo.file_resolution = dados.file_resolution

    try:
        db.commit()
        db.refresh(arquivo)
        return arquivo
    except IntegrityError as erro:
        db.rollback()
        raise HTTPException(status_code=409, detail=f"Erro ao atualizar arquivo: {erro}")


def deletar_file_service(file_id: UUID, db: Session) -> None:
    """Remove o registro do arquivo no banco de dados."""
    arquivo = buscar_file_service(file_id, db)
    db.delete(arquivo)
    db.commit()
