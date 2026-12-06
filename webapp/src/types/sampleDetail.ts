import type { DatasetFileItem } from "./sample";

export type SampleDetailItem = DatasetFileItem & {
  primary_dataset_origin: string | null;
  original_action_label: string | null;
};

export type SampleDetailResponse = {
  sample: SampleDetailItem;
  position: number;
  total: number;
  previous_id: string | null;
  next_id: string | null;
  neighbors: SampleDetailItem[];
};
