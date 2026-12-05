import type {
  DatasetDetail,
  DatasetFormData,
  DatasetsOverviewResponse,
  DatasetsQueryParams,
  DatasetUpdatePayload,
} from "../types/dataset";
import { jsonBody, request } from "./api";

export { API_URL } from "./api";

function buildQueryString(params: DatasetsQueryParams): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    const text = String(value ?? "").trim();
    // valores vazios e page/limit iguais a 0 não são enviados
    if (text && value !== 0) searchParams.set(key, text);
  });

  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export async function getDatasets(
  params: DatasetsQueryParams = {}
): Promise<DatasetsOverviewResponse> {
  const response = await request(
    `/datasets/${buildQueryString(params)}`,
    "Erro ao buscar datasets."
  );
  return response.json();
}

export async function getDatasetById(datasetId: string): Promise<DatasetDetail> {
  const response = await request(`/datasets/${datasetId}`, "Erro ao buscar detalhes do dataset.");
  return response.json();
}

export async function createDataset(data: DatasetFormData): Promise<DatasetDetail> {
  const response = await request(
    "/datasets/",
    "Erro ao cadastrar dataset.",
    jsonBody("POST", data)
  );
  return response.json();
}

export async function updateDataset(
  datasetId: string,
  data: DatasetUpdatePayload
): Promise<DatasetDetail> {
  const response = await request(
    `/datasets/${datasetId}`,
    "Erro ao atualizar dataset.",
    jsonBody("PUT", data)
  );
  return response.json();
}

export async function deleteDataset(datasetId: string): Promise<void> {
  await request(`/datasets/${datasetId}`, "Erro ao excluir dataset.", { method: "DELETE" });
}
