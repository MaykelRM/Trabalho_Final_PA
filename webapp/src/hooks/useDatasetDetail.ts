import { useEffect, useState } from "react";
import type { DatasetDetail } from "../types/dataset";
import type { DatasetFilesListResponse } from "../types/sample";
import { getDatasetById } from "../services/datasetService";
import { getDatasetFiles } from "../services/sampleService";
import { SAMPLES_PER_PAGE, type SampleFilters } from "../utils/datasetDetail.utils";

function getMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Erro ao carregar o dataset.";
}

export function useDatasetDetail(
  datasetId: string | undefined,
  filters: SampleFilters,
  page: number
) {
  const [dataset, setDataset] = useState<DatasetDetail>();
  const [datasetError, setDatasetError] = useState<string>();
  const [result, setResult] = useState<DatasetFilesListResponse>();
  const [filesError, setFilesError] = useState<string>();
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    if (!datasetId) return;
    let cancelled = false;
    setDataset(undefined);
    setResult(undefined);
    setDatasetError(undefined);

    getDatasetById(datasetId)
      .then((data) => !cancelled && setDataset(data))
      .catch((err) => !cancelled && setDatasetError(getMessage(err)));

    return () => {
      cancelled = true;
    };
  }, [datasetId]);

  useEffect(() => {
    if (!datasetId) return;
    let cancelled = false;
    setIsFetching(true);
    setFilesError(undefined);

    getDatasetFiles(datasetId, { ...filters, page, limit: SAMPLES_PER_PAGE })
      .then((data) => !cancelled && setResult(data))
      .catch((err) => {
        if (cancelled) return;
        setResult(undefined);
        setFilesError(getMessage(err));
      })
      .finally(() => !cancelled && setIsFetching(false));

    return () => {
      cancelled = true;
    };
  }, [datasetId, filters, page]);

  return { dataset, datasetError, result, filesError, isFetching };
}
