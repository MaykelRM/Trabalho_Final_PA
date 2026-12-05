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

function filterFiles(files: DatasetFileItem[], params: DatasetFilesQueryParams): DatasetFileItem[] {
  const { className, onlyReused, fileType, search } = params;
  const term = search?.trim().toLowerCase() ?? "";

  return files.filter((file) => {
    if (className && className !== "ALL" && file.action_label !== className) return false;
    if (onlyReused && file.is_primary) return false;
    if (fileType && fileType !== "ALL" && file.file_type !== fileType) return false;
    if (!term) return true;

    return [file.file_name, file.action_label, String(file.file_id)].some((value) =>
      value.toLowerCase().includes(term)
    );
  });
}

function sortFiles(
  files: DatasetFileItem[],
  sort: DatasetFilesQueryParams["sort"]
): DatasetFileItem[] {
  if (sort !== "NAME_ASC" && sort !== "CLASS_ASC") return files;

  const key = sort === "NAME_ASC" ? "file_name" : "action_label";
  return [...files].sort((a, b) => a[key].localeCompare(b[key], "pt-BR"));
}

export async function getDatasetFiles(
  datasetId: string,
  params: DatasetFilesQueryParams = {}
): Promise<DatasetFilesListResponse> {
  const page = params.page && params.page > 0 ? params.page : 1;
  const limit = params.limit && params.limit > 0 ? params.limit : 50;
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });

  const response = await request(
    `/dataset-files/dataset/${datasetId}?${query}`,
    "Erro ao buscar arquivos do dataset."
  );

  const data: DatasetFilesListResponse = await response.json();
  const rawList = Array.isArray(data?.datasetFiles) ? data.datasetFiles : [];
  const files = sortFiles(filterFiles(rawList, params), params.sort);

  return {
    page: data?.page ?? page,
    limite: data?.limite ?? limit,
    total_paginas: data?.total_paginas ?? 1,
    total_arquivos: data?.total_arquivos ?? files.length,
    datasetFiles: files,
  };
}
