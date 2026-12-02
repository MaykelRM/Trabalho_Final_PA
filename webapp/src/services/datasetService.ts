import type { DatasetDetail, DatasetFormData, DatasetsOverviewResponse } from "../types/dataset";

const API_URL = "http://localhost:8000";

export async function getDatasets(): Promise<DatasetsOverviewResponse> {
  const response = await fetch(`${API_URL}/datasets`);

  if (!response.ok) {
    throw new Error("Erro ao buscar datasets.");
  }

  return response.json();
}

export async function getDatasetById(id: string): Promise<DatasetDetail> {
  const response = await fetch(`${API_URL}/datasets/${id}`);

  if (!response.ok) {
    throw new Error("Erro ao buscar detalhes do dataset.");
  }

  return response.json();
}

export async function createDataset(data: DatasetFormData): Promise<DatasetDetail> {
  // Quando conectar ao FastAPI, descomente este bloco e remova o retorno simulado abaixo:
  /*
  const response = await fetch(`${API_URL}/datasets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar dataset.");
  }

  return response.json();
  */

  const now = new Date().toISOString();

  return {
    id: `ds-${Date.now()}`,
    name: data.name,
    description: data.description || null,
    origin: data.origin || null,
    license: data.license,
    has_videos: false,
    has_images: false,
    total_samples: 0,
    total_classes: 0,
    total_videos: 0,
    total_images: 0,
    reused_samples: 0,
    classes: [],
    created_at: now,
    updated_at: now,
  };
}
