from uuid import UUID
from fastapi import APIRouter, Depends, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from .schemas import (
    DatasetCreate,
    DatasetDetailResponse,
    DatasetUpdate,
    ListaDatasetsResponse,
)
from .service import (
    atualizar_dataset_service,
    buscar_dataset_service,
    criar_dataset_service,
    deletar_dataset_service,
    listar_datasets_service,
)
from .constants import License, DatasetOrder
from app.modules.file.constants import file_Type


router = APIRouter(prefix="/datasets", tags=["Datasets"])


@router.post("/", response_model=DatasetDetailResponse, status_code=status.HTTP_201_CREATED)
def criar_dataset(dataset: DatasetCreate, db: Session = Depends(get_db)):
    return criar_dataset_service(dataset, db)


@router.get("/", response_model=ListaDatasetsResponse)
def listar_datasets(db: Session = Depends(get_db), page: int = Query(default=1, ge=1), limit: int = Query(default=8, ge=1, le=100), nome: str | None = Query(default=None), dataset_id: UUID | None = Query(default=None), license: License | None = Query(default=None), file_type: file_Type | None = Query(default=None), classe: str | None = Query(default=None), order_by: DatasetOrder = Query(default=DatasetOrder.RECENT)):
    return listar_datasets_service(db, page = page, limit = limit, nome = nome, dataset_id = dataset_id, license = license, file_type = file_type, classe = classe, order_by=order_by)


@router.get("/{dataset_id}", response_model=DatasetDetailResponse)
def buscar_dataset(dataset_id: UUID, db: Session = Depends(get_db)):
    return buscar_dataset_service(dataset_id, db)


@router.put("/{dataset_id}", response_model=DatasetDetailResponse)
def atualizar_dataset(dataset_id: UUID, dados: DatasetUpdate, db: Session = Depends(get_db)):
    return atualizar_dataset_service(dataset_id, dados, db)


@router.delete("/{dataset_id}", status_code=status.HTTP_204_NO_CONTENT)
def deletar_dataset(dataset_id: UUID, db: Session = Depends(get_db)):
    deletar_dataset_service(dataset_id, db)
    return None
