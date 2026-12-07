import { useEffect, useState } from "react";
import type { DatasetDetail } from "../types/dataset";
import { getDatasetById } from "../services/datasetService";

type State = { id?: string; dataset?: DatasetDetail; error?: string };

export function useEditableDataset(datasetId = "") {
  const [state, setState] = useState<State>({});
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getDatasetById(datasetId)
      .then((dataset) => !cancelled && setState({ id: datasetId, dataset }))
      .catch((err) => {
        if (cancelled) return;
        const error = err instanceof Error ? err.message : "Erro ao carregar o dataset.";
        // numa recarga que falha, o dataset anterior continua na tela
        setState((prev) => ({ id: datasetId, dataset: prev.id === datasetId ? prev.dataset : undefined, error }));
      });

    return () => {
      cancelled = true;
    };
  }, [datasetId, version]);

  const isCurrent = state.id === datasetId;

  return {
    dataset: isCurrent ? state.dataset : undefined,
    error: isCurrent ? state.error : undefined,
    version,
    reload: () => setVersion((v) => v + 1),
  };
}
