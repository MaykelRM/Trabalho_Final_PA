from uuid import UUID
from fastapi import APIRouter, Depends, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from .schemas import FileCreate, FileResponse, FileResponsePaginacao
from .service import (
    adicionar_file_service,
    atualizar_file_service,
    buscar_file_service,
    deletar_file_service,
    listar_files_service,
)
from .constants import FileOrder, file_Type

router = APIRouter(prefix="/files", tags=["Files"])


@router.post("/", response_model=FileResponse, status_code=status.HTTP_201_CREATED)
def adicionar_file(file: FileCreate, db: Session = Depends(get_db)):
    return adicionar_file_service(file, db)


@router.get("/", response_model=FileResponsePaginacao)
def listar_files(db: Session = Depends(get_db), page: int = Query(default=1, ge=1), limit: int = Query(default=8, ge=1, le=100), file_name: str | None = Query(default=None), id_file: UUID | None = Query(default=None), file_type: file_Type | None = Query(default=None), order_by: FileOrder = Query(default=FileOrder.RECENT)):
    return listar_files_service(db, page = page, limit = limit, file_name = file_name, id_file = id_file, file_type = file_type, order_by = order_by)


@router.get("/{file_id}", response_model=FileResponse)
def buscar_file(file_id: UUID, db: Session = Depends(get_db)):
    return buscar_file_service(file_id, db)


@router.put("/{file_id}", response_model=FileResponse)
def atualizar_file(file_id: UUID, dados: FileCreate, db: Session = Depends(get_db)):
    return atualizar_file_service(file_id, dados, db)


@router.delete("/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
def deletar_file(file_id: UUID, db: Session = Depends(get_db)):
    deletar_file_service(file_id, db)
    return None
