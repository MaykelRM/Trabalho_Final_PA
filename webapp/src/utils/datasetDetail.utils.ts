import type { DatasetDetail } from "../types/dataset";
import type { DatasetFilesQueryParams } from "../types/sample";

export type SampleFilters = Required<
  Pick<DatasetFilesQueryParams, "search" | "fileType" | "sort" | "className" | "onlyReused">
>;

export const SAMPLES_PER_PAGE = 6;

export const INITIAL_SAMPLE_FILTERS: SampleFilters = {
  search: "",
  fileType: "ALL",
  sort: "RECENT",
  className: "ALL",
  onlyReused: false,
};

export const TYPE_OPTIONS = [
  { value: "ALL", label: "Todos os tipos" },
  { value: "image", label: "Imagens" },
  { value: "video", label: "Vídeos" },
];

export const SAMPLE_SORT_OPTIONS = [
  { value: "RECENT", label: "Mais recentes" },
  { value: "NAME_ASC", label: "Nome (A–Z)" },
  { value: "CLASS_ASC", label: "Classe (A–Z)" },
];

export function formatNumber(value: number): string {
  return value.toLocaleString("pt-BR");
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getStats(dataset: DatasetDetail) {
  return [
    { label: "amostras", value: formatNumber(dataset.total_samples) },
    { label: "imagens", value: formatNumber(dataset.total_images) },
    { label: "vídeos", value: formatNumber(dataset.total_videos) },
    { label: "classes", value: String(dataset.classes.length).padStart(2, "0") },
    { label: "amostras reutilizadas", value: formatNumber(dataset.reused_samples) },
  ];
}
