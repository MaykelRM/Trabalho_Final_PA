import sqlite3
import uuid

from datetime import datetime
from pathlib import Path
from fastapi import APIRouter, HTTPException, status
from app.schemas.files import file_Type, FileCreate, FileResponse

router = APIRouter(
    prefix="/files",
    tags=["Files"]
)

CAMINHO_BANCO = Path(__file__).resolve().parents[2] / "acervo.db"

@router.post(
    "/",
    response_model=FileResponse,
    status_code=status.HTTP_201_CREATED
)

def adicionarFile(file: FileCreate):
    
    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row

    try:
        id_file = str(uuid.uuid4())
        data_atual = datetime.now().isoformat()

        conexao.execute("""
            INSERT INTO files (
                id_file,
                file_name,
                file_path,
                file_type,
                file_format,
                file_resolution,
                create_at,
                update_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
                id_file,
                file.file_name,
                file.file_path,
                file.file_type.value,
                file.file_format,
                file.file_resolution,
                data_atual,
                data_atual
        ))

        conexao.commit()

        cursor = conexao.execute(
            "SELECT * FROM files WHERE id_file = ?",
            (id_file,)
        )

        return dict(cursor.fetchone())

    except sqlite3.IntegrityError as erro:
            conexao.rollback()
            raise HTTPException(
                status_code=409,
                detail=f"Não foi possível cadastrar o dataset: {erro}"
            )

    finally:
        conexao.close()  

@router.get("/", response_model=list[FileResponse])
def listar_files():
    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row

    try:
        cursor = conexao.execute("""
            SELECT * FROM files
        """)

        arquivos = cursor.fetchall()

        return [dict(arquivo) for arquivo in arquivos]

    finally:
        conexao.close()