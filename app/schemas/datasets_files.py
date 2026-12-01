from pydantic import BaseModel
from uuid import UUID
from datetime import datetime

class DatasetFileCreate(BaseModel):
    dataset_id_FK: UUID
    file_id_FK: UUID
    action_label: str
    is_primary: bool = True


class DatasetFileResponse(BaseModel):
    dataset_id_FK: UUID
    file_id_FK: UUID
    action_label: str
    is_primary: bool
    create_at: datetime