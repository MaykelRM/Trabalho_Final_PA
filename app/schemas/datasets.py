from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from enum import Enum

class License(str, Enum):
        MIT = "MIT"
        CC_BY = "CC-BY"
        CC_BY_NC ="CC-BY-NC"
        ACADEMIC = "ACADEMIC"
        PROPRIETARY = "PROPRIETARY"
        UNKNOWN = "UNKNOWN"    

class DatasetCreate(BaseModel):
    name: str
    description: str | None = None
    origin: str
    license: License
    has_videos: bool = False
    has_images: bool = False

class DatasetResponse(BaseModel):
    id: UUID
    name: str
    description: str | None
    origin: str
    license: License
    has_videos: bool
    has_images: bool
    created_at: datetime
    updated_at: datetime


class ListaDatasetsResponse(BaseModel):
    total: int
    total_videos: int
    total_img: int
    datasets: list[DatasetResponse]
