import type { DatasetDetail, DatasetFormData, DatasetsOverviewResponse } from "../types/dataset";

const API_URL = "http://localhost:8000";

export type DatasetsQueryParams = {
  search?: string;
  mediaType?: "ALL" | "BOTH" | "IMAGES" | "VIDEOS";
  sort?: "RECENT" | "SAMPLES_DESC" | "NAME_ASC";
  page?: number;
  limit?: number;
};

export async function getDatasets(
  params: DatasetsQueryParams = {}
): Promise<DatasetsOverviewResponse> {
  const searchParams = new URLSearchParams();

  if (params.search?.trim()) searchParams.set("search", params.search.trim());
  if (params.mediaType && params.mediaType !== "ALL") {
    searchParams.set("media_type", params.mediaType);
  }
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));

  const qs = searchParams.toString();
  const response = await fetch(`${API_URL}/datasets/${qs ? `?${qs}` : ""}`);
  if (!response.ok) throw new Error("Erro ao buscar datasets.");
  return response.json();
}

export async function getDatasetById(id: string): Promise<DatasetDetail> {
  const response = await fetch(`${API_URL}/datasets/${id}`);
  if (!response.ok) throw new Error("Erro ao buscar detalhes do dataset.");
  return response.json();
}

export async function createDataset(data: DatasetFormData): Promise<DatasetDetail> {
  const response = await fetch(`${API_URL}/datasets/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Erro ao cadastrar dataset.");
  return response.json();
}

export async function updateDataset(
  id: string,
  data: {
    name: string;
    description: string | null;
    origin: string | null;
    license: string;
    has_videos: boolean;
    has_images: boolean;
  }
): Promise<DatasetDetail> {
  const response = await fetch(`${API_URL}/datasets/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Erro ao atualizar dataset.");
  return response.json();
}
