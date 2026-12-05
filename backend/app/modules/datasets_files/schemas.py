from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, ConfigDict


class DatasetFileCreate(BaseModel):
    dataset_id_FK: UUID
    file_id_FK: UUID
    action_label: str
    is_primary: bool = True


class DatasetFileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    dataset_id_FK: UUID
    file_id_FK: UUID
    action_label: str
    is_primary: bool
    create_at: datetime


class DatasetFileDetailResponse(BaseModel):
    file_id: UUID
    file_name: str
    file_path: str
    file_type: str
    file_format: str
    file_resolution: str | None = None
    action_label: str
    is_primary: bool
    primary_dataset_id: UUID | None = None
    primary_dataset_name: str | None = None

class ListaFilesDatasetsResponse(BaseModel):
    page: int
    limite: int
    total_paginas: int
    total_arquivos: int
    datasetFiles: list[DatasetFileDetailResponse]