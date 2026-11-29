from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Literal

class DatasetCreate(BaseModel):
    name: str
    description: str | None = None
    origin: str
    license: Literal[
        "MIT",  
        "CC-BY",
        "CC-BY-NC",
        "ACADEMIC",
        "PROPRIETARY",
        "UNKNOWN"
    ]
    has_videos: bool = False
    has_images: bool = False

class DatasetResponse(BaseModel):
    id: UUID
    name: str
    description: str | None
    origin: str
    license: str
    has_videos: bool
    has_images: bool
    created_at: datetime
    updated_at: datetime