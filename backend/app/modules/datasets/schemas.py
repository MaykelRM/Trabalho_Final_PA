from pydantic import BaseModel, ConfigDict
from uuid import UUID
from datetime import datetime
from enum import Enum
from .constants import License


class DatasetCreate(BaseModel):
    name: str
    description: str | None = None
    origin: str | None = None
    license: License


class DatasetUpdate(BaseModel):
    name: str
    description: str | None = None
    origin: str | None = None
    license: License
    has_videos: bool
    has_images: bool


class ClassSummary(BaseModel):
    name: str
    total_samples: int


class DatasetSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    name: str
    description: str | None
    origin: str | None
    license: License
    has_videos: bool
    has_images: bool
    total_samples: int = 0
    total_classes: int = 0
    created_at: datetime
    updated_at: datetime


class DatasetDetailResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    name: str
    description: str | None
    origin: str | None
    license: License
    has_videos: bool
    has_images: bool
    total_samples: int = 0
    total_videos: int = 0
    total_images: int = 0
    reused_samples: int = 0
    classes: list[ClassSummary] = []
    created_at: datetime
    updated_at: datetime


class ListaDatasetsResponse(BaseModel):
    total_datasets: int
    total_samples: int
    total_classes: int
    total_videos: int
    total_images: int
    pagina: int
    limite: int
    total_paginas: int
    datasets: list[DatasetSummary]
