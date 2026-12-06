from uuid import UUID
from fastapi import APIRouter, Depends, File, Form, UploadFile, status
from sqlalchemy.orm import Session
from app.database import get_db
from typing import Literal
from .schemas import (
    DatasetFileCreate,
    DatasetFileDetailResponse,
    DatasetFileResponse,
    ListaFilesDatasetsResponse,
)
from .service import (
    atualizar_vinculo_service,
    cadastrar_amostras_service,
    criar_vinculo_service,
    deletar_vinculo_service,
    listar_arquivos_do_dataset_service,
    listar_vinculos_service,
)
from fastapi import APIRouter, Depends, File, Form, Query, UploadFile, status

router = APIRouter(prefix="/dataset-files", tags=["Dataset Files"])


@router.post("/samples", status_code=status.HTTP_201_CREATED)
def cadastrar_amostras(
    target_dataset_id: str = Form(...),
    action_label: str = Form(""),
    reused_classes: str = Form("[]"),
    resolutions: list[str] = Form(default=[]),
    files: list[UploadFile] = File(default=[]),
    db: Session = Depends(get_db),
):
    return cadastrar_amostras_service(
        target_dataset_id=target_dataset_id,
        action_label=action_label,
        reused_classes=reused_classes,
        resolutions=resolutions,
        files=files,
        db=db,
    )


@router.get("/dataset/{dataset_id}", response_model=ListaFilesDatasetsResponse)
def listar_arquivos_do_dataset(
    dataset_id: UUID,
    db: Session = Depends(get_db),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=6, ge=1, le=100),
    search: str | None = Query(default=None, max_length=255),
    class_name: str | None = Query(default=None),
    file_type: Literal["image", "video"] | None = Query(default=None),
    only_reused: bool = Query(default=False),
    sort: Literal["RECENT", "NAME_ASC", "CLASS_ASC"] = Query(default="NAME_ASC"),
):
    return listar_arquivos_do_dataset_service(
        dataset_id,
        db,
        page=page,
        limit=limit,
        search=search,
        class_name=class_name,
        file_type=file_type,
        only_reused=only_reused,
        sort=sort,
    )


@router.post(
    "/", response_model=DatasetFileResponse, status_code=status.HTTP_201_CREATED
)
def criar_vinculo(dados: DatasetFileCreate, db: Session = Depends(get_db)):
    return criar_vinculo_service(dados, db)


@router.get("/", response_model=list[DatasetFileResponse])
def listar_vinculos(db: Session = Depends(get_db)):
    return listar_vinculos_service(db)


@router.put("/{dataset_id}/{file_id}", response_model=DatasetFileResponse)
def atualizar_vinculo(
    dataset_id: UUID,
    file_id: UUID,
    dados: DatasetFileCreate,
    db: Session = Depends(get_db),
):
    return atualizar_vinculo_service(dataset_id, file_id, dados, db)


@router.delete("/{dataset_id}/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
def deletar_vinculo(dataset_id: UUID, file_id: UUID, db: Session = Depends(get_db)):
    deletar_vinculo_service(dataset_id, file_id, db)
    return None
