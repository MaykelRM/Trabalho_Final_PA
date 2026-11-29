
import sqlite3
import uuid

from datetime import datetime
from pathlib import Path
from fastapi import APIRouter, HTTPException, status
from app.schemas.datasets import DatasetCreate, DatasetResponse


router = APIRouter(
    prefix="/datasets",
    tags=["Datasets"]
)

# Caminho do banco de dados
CAMINHO_BANCO = Path(__file__).resolve().parents[2] / "acervo.db"


@router.post(
    "/",
    response_model=DatasetResponse,
    status_code=status.HTTP_201_CREATED
)
def criar_dataset(dataset: DatasetCreate):

    # Abrindo conexão com o banco
    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row

    try:
        # Gerando ID e datas
        id_dataset = str(uuid.uuid4())
        data_atual = datetime.now().isoformat()

        # Executando INSERT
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

        # Salvando alterações
        conexao.commit()

        # Buscando o registro inserido
        conexao.row_factory = sqlite3.Row
        cursor = conexao.execute(
            "SELECT * FROM datasets WHERE id = ?",
            (id_dataset,)
        )

        resultado = cursor.fetchone()

        # Convertendo os valores booleanos para bool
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
