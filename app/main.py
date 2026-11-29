from fastapi import FastAPI
from app.routers import datasets, files

app = FastAPI(
    title="Acervo API",
    description="API para gerenciamento de datasets",
    version="1.0.0"
)

# Registrando as rotas
app.include_router(datasets.router)
app.include_router(files.router)

@app.get("/")
def inicio():
    return {"mensagem": "API Acervo!"}
