from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Literal
from enum import Enum


class file_Type(str, Enum):
    VIDEO = "video"
    IMG = "Imagem"


class FileCreate(BaseModel):
    file_name: str
    file_path: str 
    file_type: file_Type 
    file_format: str 
    file_resolution: str



class FileResponse(BaseModel):
    id_file: UUID
    file_name: str
    file_path: str
    file_type: file_Type
    file_format: str
    file_resolution: str
    create_at: datetime
    update_at: datetime
