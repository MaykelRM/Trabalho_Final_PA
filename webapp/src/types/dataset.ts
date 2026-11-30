// Item da lista na rota GET geral (/datasets)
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

// Resposta completa da rota GET geral (/datasets)
export type DatasetsOverviewResponse = {
  total_datasets: number;
  total_samples: number;
  total_classes: number;
  total_videos: number;
  total_images: number;
  datasets: DatasetSummary[];
};

// Resposta da rota GET específica (/datasets/{id})
export type DatasetDetail = DatasetSummary & {
  total_videos: number;
  total_images: number;
  reused_samples: number;
  classes: {
    name: string;
    total_samples: number;
  }[];
};

// Payload enviado no formulário (POST /datasets)
export type DatasetFormData = {
  name: string;
  description: string;
  origin: string;
  license: string;
};
