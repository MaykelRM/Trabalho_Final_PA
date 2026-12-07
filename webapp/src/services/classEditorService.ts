import type { ClassChangePayload, ClassOverview, ReusedSource } from "../types/classEditor";
import type { DatasetFileItem } from "../types/sample";
import { API_URL, jsonBody } from "./api";
import { getDatasetFiles } from "./sampleService";

const PAGE_LIMIT = 100;
const CONCURRENCY = 6;

type Task = () => Promise<void>;

// Todos os vínculos de uma classe, 100 por requisição
async function getClassFiles(
  datasetId: string,
  className: string,
  onlyReused = false
): Promise<DatasetFileItem[]> {
  const params = { className, onlyReused, limit: PAGE_LIMIT } as const;
  const first = await getDatasetFiles(datasetId, { ...params, page: 1 });
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.total_paginas - 1) }, (_, i) =>
      getDatasetFiles(datasetId, { ...params, page: i + 2 })
    )
  );
  return [first, ...rest].flatMap((response) => response.datasetFiles);
}

// Totais por tipo e de onde vêm as amostras reutilizadas, agrupadas por dataset de origem
export async function getClassOverview(datasetId: string, className: string): Promise<ClassOverview> {
  const count = (fileType: "image" | "video") =>
    getDatasetFiles(datasetId, { className, fileType, limit: 1 }).then((r) => r.total_arquivos);

  const [images, videos, reused] = await Promise.all([
    count("image"),
    count("video"),
    getClassFiles(datasetId, className, true),
  ]);

  const groups = new Map<string, ReusedSource>();
  for (const file of reused) {
    if (!file.primary_dataset_id) continue;

    const group = groups.get(file.primary_dataset_id) ?? {
      dataset_id: file.primary_dataset_id,
      dataset_name: file.primary_dataset_name ?? "Dataset de origem",
      images: 0,
      videos: 0,
    };
    if (file.file_type === "video") group.videos++;
    else group.images++;
    groups.set(group.dataset_id, group);
  }

  return { images, videos, sources: [...groups.values()] };
}

// Roda as tarefas poucas por vez, para não abrir centenas de requisições juntas
async function runLimited(tasks: Task[]): Promise<number> {
  let failed = 0;
  let next = 0;

  async function worker() {
    while (next < tasks.length) {
      const task = tasks[next++];
      try {
        await task();
      } catch {
        failed++;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, tasks.length) }, worker));
  return failed;
}

// DELETE /dataset-files/{dataset_id}/{file_id}; 404 significa que o vínculo já foi removido
async function removeLink(datasetId: string, fileId: string): Promise<void> {
  const response = await fetch(`${API_URL}/dataset-files/${datasetId}/${fileId}`, {
    method: "DELETE",
  });
  if (!response.ok && response.status !== 404) throw new Error("Erro ao remover vínculo.");
}

// PUT /dataset-files/{dataset_id}/{file_id}; is_primary é reenviado como está
async function renameLink(datasetId: string, file: DatasetFileItem, label: string): Promise<void> {
  const response = await fetch(
    `${API_URL}/dataset-files/${datasetId}/${file.file_id}`,
    jsonBody("PUT", {
      dataset_id_FK: datasetId,
      file_id_FK: file.file_id,
      action_label: label,
      is_primary: file.is_primary,
    })
  );
  if (!response.ok) throw new Error("Erro ao renomear classe.");
}

// Usa as rotas PUT e DELETE existentes: primeiro as remoções, depois as renomeações
export async function applyClassChanges(
  datasetId: string,
  changes: ClassChangePayload[]
): Promise<void> {
  const removals: Task[] = [];
  const renames: Task[] = [];

  for (const change of changes) {
    const newName = change.new_name;
    const needsList = newName !== null || change.remove_reused_from.length > 0;
    const files = needsList ? await getClassFiles(datasetId, change.class_name) : [];

    const removedIds = new Set(change.remove_file_ids);
    for (const file of files) {
      const sourceId = file.primary_dataset_id;
      if (!file.is_primary && sourceId && change.remove_reused_from.includes(sourceId)) {
        removedIds.add(file.file_id);
      }
    }
    removedIds.forEach((id) => removals.push(() => removeLink(datasetId, id)));

    if (newName) {
      files
        .filter((file) => !removedIds.has(file.file_id))
        .forEach((file) => renames.push(() => renameLink(datasetId, file, newName)));
    }
  }

  const failed = (await runLimited(removals)) + (await runLimited(renames));
  if (failed > 0) {
    const total = removals.length + renames.length;
    throw new Error(
      `${failed} de ${total} operações falharam. As demais foram aplicadas; confira a tela e salve de novo.`
    );
  }
}
