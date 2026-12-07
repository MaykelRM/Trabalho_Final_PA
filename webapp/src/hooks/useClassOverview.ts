import { useEffect, useState } from "react";
import type { ClassOverview } from "../types/classEditor";
import { getClassOverview } from "../services/classEditorService";

type State = { key?: string; data?: ClassOverview; error?: string };

export function useClassOverview(datasetId: string, className: string, version: number) {
  const [state, setState] = useState<State>({});
  const key = `${datasetId}/${className}/${version}`;

  useEffect(() => {
    if (!datasetId || !className) return;
    let cancelled = false;

    getClassOverview(datasetId, className)
      .then((data) => !cancelled && setState({ key, data }))
      .catch((err) => {
        if (cancelled) return;
        setState({ key, error: err instanceof Error ? err.message : "Erro ao carregar a classe." });
      });

    return () => {
      cancelled = true;
    };
  }, [datasetId, className, key]);

  const isCurrent = state.key === key;

  return {
    overview: isCurrent ? state.data : undefined,
    error: isCurrent ? state.error : undefined,
  };
}
