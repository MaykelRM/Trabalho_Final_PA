from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.shared import models
from app.modules.datasets.routes import router as dataset_router
from app.modules.file.routes import router as file_router
from app.modules.datasets_files.routes import router as dataset_file_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Acervo Visão Computacional API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(dataset_router)
app.include_router(file_router)
app.include_router(dataset_file_router)
