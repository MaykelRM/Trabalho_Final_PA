
import sqlite3
import uuid

from datetime import datetime
from pathlib import Path
from fastapi import APIRouter, HTTPException, status
from app.schemas.datasets import DatasetCreate, DatasetResponse, ListaDatasetsResponse
from uuid import UUID




router = APIRouter(
    prefix="/datasets",
    tags=["Datasets"]
)

CAMINHO_BANCO = Path(__file__).resolve().parents[2] / "acervo.db"


@router.post(
    "/",
    response_model=DatasetResponse,
    status_code=status.HTTP_201_CREATED
)
def criar_dataset(dataset: DatasetCreate):

    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row

    try:
        id_dataset = str(uuid.uuid4())
        data_atual = datetime.now().isoformat()

        conexao.execute("""
            INSERT INTO datasets (
                id,
                name,
                description,
                origin,
                license,
                has_videos,
                has_images,
                created_at,
                updated_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            id_dataset,
            dataset.name,
            dataset.description,
            dataset.origin,
            dataset.license,
            int(dataset.has_videos),
            int(dataset.has_images),
            data_atual,
            data_atual
        ))

        conexao.commit()

        conexao.row_factory = sqlite3.Row
        cursor = conexao.execute(
            "SELECT * FROM datasets WHERE id = ?",
            (id_dataset,)
        )

        resultado = cursor.fetchone()

        resposta = dict(resultado)
        resposta["has_videos"] = bool(resposta["has_videos"])
        resposta["has_images"] = bool(resposta["has_images"])

        return resposta

    except sqlite3.IntegrityError as erro:
        conexao.rollback()
        raise HTTPException(
            status_code=409,
            detail=f"Não foi possível cadastrar o dataset: {erro}"
        )

    finally:
        conexao.close()

@router.get(
    "/{dataset_id}",
    response_model=DatasetResponse
)
def buscar_dataset(dataset_id: UUID):

    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row

    try:
        cursor = conexao.execute("""
            SELECT *
            FROM datasets
            WHERE id = ?
        """, (str(dataset_id),))

        dataset = cursor.fetchone()

        if dataset is None:
            raise HTTPException(
                status_code=404,
                detail="Dataset não encontrado"
            )

        resposta = dict(dataset)
        resposta["has_videos"] = bool(resposta["has_videos"])
        resposta["has_images"] = bool(resposta["has_images"])

        return resposta

    finally:
        conexao.close()

        
@router.get("/", response_model=ListaDatasetsResponse)
def listar_datasets():

    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row
    cursor = conexao.cursor()

    try:
        cursor.execute("""
            SELECT *
            FROM datasets
        """)

        datasets = cursor.fetchall()

        cursor.execute("""
            SELECT 
                COUNT(*) AS total,
                    COALESCE(SUM(has_videos), 0) AS total_videos,
                    COALESCE(SUM(has_images), 0) AS total_imagens
                FROM datasets
            """)

        total = dict(cursor.fetchone())
        listaTotalVideoImg = []

        for dataset in datasets:
            resposta = dict(dataset)
            resposta["has_videos"] = bool(resposta["has_videos"])
            resposta["has_images"] = bool(resposta["has_images"])
            listaTotalVideoImg.append(resposta)

        return {
            "total": total["total"],
            "total_videos": total["total_videos"],
            "total_img": total["total_imagens"],
            "datasets": listaTotalVideoImg
        }

    finally:
        conexao.close()