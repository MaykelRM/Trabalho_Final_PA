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
};

export type DatasetFormData = {
  name: string;
  description: string;
  origin: string;
  license: string;
};
