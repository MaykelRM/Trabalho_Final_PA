import type { DatasetFileItem } from "../types/sample";
import type { SampleDetailItem, SampleDetailResponse } from "../types/sampleDetail";
import { jsonBody, request } from "./api";
import { getDatasetById } from "./datasetService";
import { buildMediaUrl, getDatasetFiles } from "./sampleService";

const FETCH_LIMIT = 100;
const NEIGHBORS = 4;

type FileResponse = Pick<
  SampleDetailItem,
  "file_name" | "file_path" | "file_type" | "file_format" | "file_resolution"
> & { id_file: string };

async function getFileById(fileId: string): Promise<FileResponse> {
  const response = await request(`/files/${fileId}`, "Erro ao buscar a amostra.");
  return response.json();
}

// Todos os vínculos do dataset, em ordem de nome: dão a posição, o total e as vizinhas
export async function getDatasetLinks(datasetId: string): Promise<DatasetFileItem[]> {
  const params = { limit: FETCH_LIMIT, sort: "NAME_ASC" } as const;
  const first = await getDatasetFiles(datasetId, { ...params, page: 1 });
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.total_paginas - 1) }, (_, i) =>
      getDatasetFiles(datasetId, { ...params, page: i + 2 })
    )
  );
  return [first, ...rest].flatMap((response) => response.datasetFiles);
}

// Dados que só existem no dataset original: a origem e a classe que o arquivo tinha lá
async function getOriginInfo(link: DatasetFileItem) {
  if (link.is_primary || !link.primary_dataset_id) {
    return { primary_dataset_origin: null, original_action_label: null };
  }

  const [dataset, files] = await Promise.all([
    getDatasetById(link.primary_dataset_id),
    getDatasetFiles(link.primary_dataset_id, { search: link.file_id, limit: 1 }),
  ]);
  const original = files.datasetFiles.find((f) => f.file_id === link.file_id);

  return {
    primary_dataset_origin: dataset.origin,
    original_action_label: original?.action_label ?? null,
  };
}

export async function getSampleDetail(
  links: DatasetFileItem[],
  fileId: string
): Promise<SampleDetailResponse> {
  const index = links.findIndex((link) => link.file_id === fileId);
  if (index < 0) throw new Error("Amostra não encontrada neste dataset.");

  const link = links[index];
  const [file, origin] = await Promise.all([getFileById(fileId), getOriginInfo(link)]);
  const start = Math.max(0, Math.min(index - 1, links.length - NEIGHBORS));
  const toItem = (item: DatasetFileItem): SampleDetailItem => ({
    ...item,
    primary_dataset_origin: null,
    original_action_label: null,
  });
  const { id_file, ...fileData } = file;

  return {
    sample: { ...link, ...fileData, ...origin },
    position: index + 1,
    total: links.length,
    previous_id: links[index - 1]?.file_id ?? null,
    next_id: links[index + 1]?.file_id ?? null,
    neighbors: links.slice(start, start + NEIGHBORS).map(toItem),
  };
}

export async function updateSampleClass(
  datasetId: string,
  sample: SampleDetailItem,
  actionLabel: string
): Promise<void> {
  await request(
    `/dataset-files/${datasetId}/${sample.file_id}`,
    "Erro ao editar o arquivo.",
    jsonBody("PUT", {
      dataset_id_FK: datasetId,
      file_id_FK: sample.file_id,
      action_label: actionLabel,
      is_primary: sample.is_primary,
    })
  );
}

export async function removeSample(datasetId: string, fileId: string): Promise<void> {
  await request(`/dataset-files/${datasetId}/${fileId}`, "Erro ao deletar o arquivo.", {
    method: "DELETE",
  });
}

// O atributo "download" é ignorado entre origens diferentes, por isso o arquivo vira um blob
export async function downloadSample(sample: SampleDetailItem): Promise<void> {
  const response = await fetch(buildMediaUrl(sample.file_path));
  if (!response.ok) throw new Error("Erro ao baixar o arquivo.");

  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = sample.file_name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
