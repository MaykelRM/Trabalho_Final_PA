import type {
  ClassChangePayload,
  ClassChanges,
  RemovalStatus,
  ReusedSource,
  StagedChanges,
} from "../types/classEditor";
import type { DatasetFileItem } from "../types/sample";
import { formatNumber } from "./datasetDetail.utils";

export const SAMPLES_PER_PAGE = 10;
export const SEARCH_DELAY = 300;

function plural(count: number, one: string, many: string): string {
  return `${formatNumber(count)} ${count === 1 ? one : many}`;
}

function describe(images: number, videos: number, separator: string): string {
  return [
    images > 0 && plural(images, "imagem", "imagens"),
    videos > 0 && plural(videos, "vídeo", "vídeos"),
  ]
    .filter(Boolean)
    .join(separator);
}

export function describeMedia(images: number, videos: number): string {
  return describe(images, videos, " · ");
}

export function describeSource(source: ReusedSource): string {
  return describe(source.images, source.videos, " e ");
}

// Novo nome da classe, ou undefined se não houve renomeação válida
export function getRenamedTo(className: string, changes?: ClassChanges): string | undefined {
  const name = changes?.newName?.trim();
  return name && name !== className ? name : undefined;
}

export function countClassChanges(className: string, changes?: ClassChanges): number {
  if (!changes) return 0;
  return (
    (getRenamedTo(className, changes) ? 1 : 0) +
    changes.removedFiles.length +
    changes.removedSources.length
  );
}

export function countChanges(staged: StagedChanges): number {
  return Object.entries(staged).reduce((sum, [name, c]) => sum + countClassChanges(name, c), 0);
}

export function buildChanges(staged: StagedChanges): ClassChangePayload[] {
  return Object.entries(staged)
    .map(([className, c]) => ({
      class_name: className,
      new_name: getRenamedTo(className, c) ?? null,
      remove_file_ids: c.removedFiles,
      remove_reused_from: c.removedSources,
    }))
    .filter((c) => c.new_name || c.remove_file_ids.length > 0 || c.remove_reused_from.length > 0);
}

export function getRemovalStatus(file: DatasetFileItem, changes?: ClassChanges): RemovalStatus {
  const sourceId = file.primary_dataset_id;
  if (!file.is_primary && sourceId && changes?.removedSources.includes(sourceId)) return "source";
  if (changes?.removedFiles.includes(file.file_id)) return "file";
  return "active";
}
