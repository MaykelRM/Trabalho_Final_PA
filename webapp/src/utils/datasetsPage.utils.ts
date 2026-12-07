import type { DatasetOrderBy, DatasetSummary, MediaType } from "../types/dataset";

export type MediaFilter = "ALL" | MediaType;

export type Filters = {
  nome: string;
  mediaType: MediaFilter;
  order_by: DatasetOrderBy;
};

export const PAGE_SIZE = 8;

export const INITIAL_FILTERS: Filters = {
  nome: "",
  mediaType: "ALL",
  order_by: "recent",
};

export const MEDIA_OPTIONS = [
  { value: "ALL", label: "Todos os formatos" },
  { value: "image", label: "Apenas imagens" },
  { value: "video", label: "Apenas vídeos" },
];

export const SORT_OPTIONS = [
  { value: "recent", label: "Mais recentes" },
  { value: "oldest", label: "Mais antigos" },
  { value: "alphabetical", label: "Nome (A–Z)" },
];

export function getMediaLabel(ds: DatasetSummary): string {
  if (ds.has_images && ds.has_videos) return "Imagens e vídeos";
  if (ds.has_images) return "Imagens";
  if (ds.has_videos) return "Vídeos";
  return "Sem mídia";
}

export function hasOnlyMedia(ds: DatasetSummary, type: MediaType): boolean {
  return type === "image" ? ds.has_images && !ds.has_videos : ds.has_videos && !ds.has_images;
}

export function getVisiblePageNumbers(currentPage: number, totalPages: number): number[] {
  const start = Math.max(1, currentPage - 1);
  const end = Math.min(totalPages, currentPage + 1);
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => start + i);
}
