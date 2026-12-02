from uuid import UUID
from fastapi import APIRouter, Depends, status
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

router = APIRouter(prefix="/datasets", tags=["Datasets"])


@router.post("/", response_model=DatasetDetailResponse, status_code=status.HTTP_201_CREATED)
def criar_dataset(dataset: DatasetCreate, db: Session = Depends(get_db)):
    return criar_dataset_service(dataset, db)


@router.get("/", response_model=ListaDatasetsResponse)
def listar_datasets(db: Session = Depends(get_db)):
    return listar_datasets_service(db)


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
