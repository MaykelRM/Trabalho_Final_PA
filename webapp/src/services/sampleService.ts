import type { DatasetFileItem } from "../types/dataset";
import type { AddSamplesPayload } from "../types/sample";
import { getMediaResolution } from "../utils/mediaResolution";

export const API_URL = "http://localhost:8000";

export async function addSamplesToDataset(payload: AddSamplesPayload): Promise<void> {
  const formData = new FormData();
  formData.append("target_dataset_id", payload.target_dataset_id);
  formData.append("action_label", payload.action_label);
  formData.append("reused_classes", JSON.stringify(payload.reused_classes));

  const resolutions = await Promise.all(payload.files.map((file) => getMediaResolution(file)));

  payload.files.forEach((file, index) => {
    formData.append("files", file);
    formData.append("resolutions", resolutions[index]);
  });

  const response = await fetch(`${API_URL}/dataset-files/samples`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar amostras.");
  }
}

export async function getDatasetFiles(datasetId: string): Promise<DatasetFileItem[]> {
  // Se o seu endpoint for /dataset-files/?dataset_id=... ou /datasets/:id/files, ajuste aqui
  const response = await fetch(`${API_URL}/dataset-files/dataset/${datasetId}`);
  if (!response.ok) {
    throw new Error("Erro ao buscar arquivos do dataset.");
  }
  return response.json();
}

export function buildMediaUrl(filePath: string): string {
  return `${API_URL}/${filePath.replace(/^\/+/, "")}`;
}

export function resolveCoverUrl(files: DatasetFileItem[]): string | undefined {
  const firstImage = files.find((f) => f.file_type === "image" && Boolean(f.file_path));
  if (firstImage) return buildMediaUrl(firstImage.file_path);

  const firstAny = files.find((f) => Boolean(f.file_path));
  if (firstAny) return buildMediaUrl(firstAny.file_path);

  return undefined;
}
