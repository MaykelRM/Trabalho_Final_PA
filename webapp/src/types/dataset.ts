export type ClassSummary = {
  name: string;
  total_samples: number;
};

export type DatasetSummary = {
  id: string;
  name: string;
  description: string | null;
  origin: string | null;
  license: string;
  has_videos: boolean;
  has_images: boolean;
  total_samples: number;
  total_classes: number;
  created_at: string;
  updated_at: string;
};

export type DatasetDetail = Omit<DatasetSummary, "total_classes"> & {
  total_videos: number;
  total_images: number;
  reused_samples: number;
  classes: ClassSummary[];
};

export type DatasetsOverviewResponse = {
  total_datasets: number;
  total_samples: number;
  total_classes: number;
  total_videos: number;
  total_images: number;
  datasets: DatasetSummary[];
  pagina?: number;
  limite?: number;
  total_paginas?: number;
};

export type DatasetFormData = {
  name: string;
  description: string;
  origin: string;
  license: string;
};

export type DatasetFileItem = {
  file_id: string;
  file_name: string;
  file_path: string;
  file_type: "image" | "video" | string;
  file_format: string;
  file_resolution: string | null;
  action_label: string;
  is_primary: boolean;
  primary_dataset_id: string | null;
  primary_dataset_name: string | null;
};
