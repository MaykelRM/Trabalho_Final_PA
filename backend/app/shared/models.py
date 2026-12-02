import uuid
from datetime import datetime
from sqlalchemy import Boolean, CheckConstraint, Column, DateTime, ForeignKey, String
from sqlalchemy.orm import relationship
from app.database import Base

class DatasetModel(Base):
    __tablename__ = "datasets"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False, unique=True, index=True)
    description = Column(String, nullable=True)
    origin = Column(String, nullable=True)  # Opcional no formulário do frontend
    license = Column(String, nullable=False)
    has_videos = Column(Boolean, nullable=False, default=False)
    has_images = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime, nullable=False, default=datetime.now)
    updated_at = Column(DateTime, nullable=False, default=datetime.now, onupdate=datetime.now)

    __table_args__ = (
        CheckConstraint(
            "license IN ('MIT', 'CC-BY', 'CC-BY-NC', 'ACADEMIC', 'PROPRIETARY', 'UNKNOWN')",
            name="check_valid_license",
        ),
    )

    dataset_files = relationship(
        "DatasetFileModel",
        back_populates="dataset",
        cascade="all, delete-orphan",
    )


class FileModel(Base):
    __tablename__ = "files"

    id_file = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    file_name = Column(String, nullable=False)
    file_path = Column(String, nullable=False, unique=True)
    file_type = Column(String, nullable=False)
    file_format = Column(String, nullable=False)
    file_resolution = Column(String, nullable=True)  # Pode ser nulo no upload inicial
    create_at = Column(DateTime, nullable=False, default=datetime.now)
    update_at = Column(DateTime, nullable=False, default=datetime.now, onupdate=datetime.now)

    dataset_links = relationship(
        "DatasetFileModel",
        back_populates="file",
        cascade="all, delete-orphan",
    )


class DatasetFileModel(Base):
    __tablename__ = "dataset_file"

    dataset_id_FK = Column(
        String,
        ForeignKey("datasets.id", ondelete="CASCADE"),
        primary_key=True,
    )
    file_id_FK = Column(
        String,
        ForeignKey("files.id_file", ondelete="CASCADE"),
        primary_key=True,
    )
    action_label = Column(String, nullable=False, index=True)
    is_primary = Column(Boolean, nullable=False, default=True)
    create_at = Column(DateTime, nullable=False, default=datetime.now)

    dataset = relationship("DatasetModel", back_populates="dataset_files")
    file = relationship("FileModel", back_populates="dataset_links")
