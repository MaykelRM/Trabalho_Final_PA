import sqlite3
import uuid
from pathlib import Path
from datetime import datetime

CAMINHO_BANCO = Path("acervo.db")

conexao = sqlite3.connect(CAMINHO_BANCO)
conexao.row_factory = sqlite3.Row
conexao.execute("PRAGMA foreign_keys = ON")
cursor = conexao.cursor ()

cursor.execute("""
    CREATE TABLE IF NOT EXISTS datasets (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        description TEXT,
        origin TEXT NOT NULL,

        license TEXT NOT NULL CHECK (
            license IN (
                'MIT',
                'CC-BY',
                'CC-BY-NC',
                'ACADEMIC',
                'PROPRIETARY',
                'UNKNOWN'
            )
        ),

        has_videos INTEGER NOT NULL DEFAULT 0,
        has_images INTEGER NOT NULL DEFAULT 0,

        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )
""")


cursor.execute("""
    CREATE TABLE IF NOT EXISTS files (
        id_file TEXT PRIMARY KEY,
        file_name TEXT NOT NULL,
        file_path TEXT NOT NULL UNIQUE,
        file_type TEXT  NOT NULL,
        file_format TEXT NOT NULL,
        file_resolution TEXT NOT NULL,
        create_at TEXT NOT NULL,
        update_at TEXT NOT NULL
    )
""")

cursor.execute("""
    CREATE TABLE IF NOT EXISTS dataset_file (
        dataset_id_FK TEXT NOT NULL,
        file_id_FK TEXT NOT NULL,
        action_label TEXT NOT NULL,
        is_primary INTEGER NOT NULL DEFAULT 1,
        create_at TEXT NOT NULL,

        PRIMARY KEY(dataset_id_FK, file_id_FK),

        FOREIGN KEY (dataset_id_FK)
            REFERENCES datasets(id)
            ON DELETE CASCADE,

        FOREIGN KEY (file_id_FK)
            REFERENCES files(id_file)
            ON DELETE CASCADE
    )
""")

conexao.commit()

id_dataset = str(uuid.uuid4())
data_atual = datetime.now().isoformat()
id_file = str(uuid.uuid4())

conexao.commit()
print("Tabelas cadastrado")

conexao.close()