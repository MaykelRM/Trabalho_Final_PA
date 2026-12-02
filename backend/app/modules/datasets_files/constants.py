from pathlib import Path

PASTA_UPLOADS = Path(__file__).resolve().parents[3] / "uploads"
PASTA_UPLOADS.mkdir(parents=True, exist_ok=True)

VIDEO_EXTS = {"mp4", "avi", "mov"}

DATASET_NOT_FOUND = "Dataset de destino não encontrado"
ACTION_LABEL_REQUIRED = "A classe de ação de destino é obrigatória."
LINK_NOT_FOUND = "Vínculo não encontrado"
