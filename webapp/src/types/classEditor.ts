export type ClassChanges = {
  newName?: string;
  removedFiles: string[];
  removedSources: string[];
};

// Alterações ainda não salvas, indexadas pelo nome original da classe
export type StagedChanges = Record<string, ClassChanges>;

export type ClassChangePayload = {
  class_name: string;
  new_name: string | null;
  remove_file_ids: string[];
  remove_reused_from: string[];
};

export type ReusedSource = {
  dataset_id: string;
  dataset_name: string;
  images: number;
  videos: number;
};

export type ClassOverview = {
  images: number;
  videos: number;
  sources: ReusedSource[];
};

export type RemovalStatus = "active" | "file" | "source";
