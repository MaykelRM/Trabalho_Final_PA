import type { MediaType } from "./dataset";

export type DatasetClassItem = {
  id: string;
  dataset_id: string;
  dataset_name: string;
  name: string;
  media_type: "Vídeos" | "Imagens" | "Misto";
  total_samples: number;
};

export type DatasetFileItem = {
  file_id: string;
  file_name: string;
  file_path: string;
  file_type: MediaType | string;
  file_format: string;
  file_resolution: string | null;
  action_label: string;
  is_primary: boolean;
  primary_dataset_id: string | null;
  primary_dataset_name: string | null;
};

export type DatasetCover = {
  url: string;
  type: DatasetFileItem["file_type"];
};

export type DatasetFilesListResponse = {
  page: number;
  limite: number;
  total_paginas: number;
  total_arquivos: number;
  datasetFiles: DatasetFileItem[];
};

export type DatasetFilesQueryParams = {
  page?: number;
  limit?: number;
  className?: string;
  onlyReused?: boolean;
  search?: string;
  fileType?: "ALL" | MediaType;
  sort?: "RECENT" | "NAME_ASC" | "CLASS_ASC";
};

export type AddSamplesPayload = {
  target_dataset_id: string;
  action_label: string;
  files: File[];
  reused_classes: {
    source_dataset_id: string;
    action_label: string;
  }[];
};
