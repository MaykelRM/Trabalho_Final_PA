import type {
  AddSamplesPayload,
  DatasetCover,
  DatasetFileItem,
  DatasetFilesListResponse,
  DatasetFilesQueryParams,
} from "../types/sample";
import { getMediaResolution } from "../utils/mediaResolution";
import { API_URL, request } from "./api";

export function buildMediaUrl(filePath?: string | null): string {
  if (!filePath || typeof filePath !== "string") return "";

  const trimmed = filePath.trim();
  if (!trimmed || /^https?:\/\//.test(trimmed)) return trimmed;

  return `${API_URL}/${trimmed.replace(/^\/+/, "")}`;
}

export function resolveCover(files: DatasetFileItem[]): DatasetCover | undefined {
  const first = files.find((f) => f.file_path);
  return first && { url: buildMediaUrl(first.file_path), type: first.file_type };
}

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

  await request("/dataset-files/samples", "Erro ao cadastrar amostras.", {
    method: "POST",
    body: formData,
  });
}

export async function getDatasetFiles(
  datasetId: string,
  params: DatasetFilesQueryParams = {}
): Promise<DatasetFilesListResponse> {
  const { page = 1, limit = 6, search, className, fileType, onlyReused, sort } = params;
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });

  if (search?.trim()) query.set("search", search.trim());
  if (className && className !== "ALL") query.set("class_name", className);
  if (fileType && fileType !== "ALL") query.set("file_type", fileType);
  if (onlyReused) query.set("only_reused", "true");
  if (sort) query.set("sort", sort);

  const response = await request(
    `/dataset-files/dataset/${datasetId}?${query}`,
    "Erro ao buscar arquivos do dataset."
  );

  return response.json();
}
