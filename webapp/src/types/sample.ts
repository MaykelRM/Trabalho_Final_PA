export type DatasetClassItem = {
  id: string; // Ex: `${datasetId}-${className}` para identificar na seleção
  dataset_id: string;
  dataset_name: string;
  name: string; // action_label na tabela dataset_files
  media_type: "Vídeos" | "Imagens" | "Misto";
  total_samples: number;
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
