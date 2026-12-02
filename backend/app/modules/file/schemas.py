from pydantic import BaseModel, ConfigDict
from uuid import UUID
from datetime import datetime
from enum import Enum
from .constants import file_Type

class FileCreate(BaseModel):
    file_name: str
    file_path: str
    file_type: file_Type
    file_format: str
    file_resolution: str | None = None

class FileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id_file: UUID
    file_name: str
    file_path: str
    file_type: file_Type
    file_format: str
    file_resolution: str | None = None
    create_at: datetime
    update_at: datetime
