import { useEffect, useState } from "react";
import type { MediaType } from "../types/dataset";
import type { DatasetFilesListResponse } from "../types/sample";
import { getDatasetFiles } from "../services/sampleService";
import { SAMPLES_PER_PAGE } from "../utils/classEditor.utils";

type State = { scope?: string; result?: DatasetFilesListResponse };

export function useClassSamples(
  datasetId: string,
  className: string,
  search: string,
  fileType: "ALL" | MediaType,
  page: number,
  version: number
) {
  const [state, setState] = useState<State>({});
  const [error, setError] = useState<string>();
  const [isFetching, setIsFetching] = useState(true);
  const scope = `${datasetId}/${className}`;

  useEffect(() => {
    if (!datasetId || !className) return;
    let cancelled = false;
    setIsFetching(true);
    setError(undefined);

    getDatasetFiles(datasetId, {
      className,
      search,
      fileType,
      page,
      limit: SAMPLES_PER_PAGE,
      sort: "NAME_ASC",
    })
      .then((result) => !cancelled && setState({ scope, result }))
      .catch((err) => {
        if (cancelled) return;
        setState({ scope });
        setError(err instanceof Error ? err.message : "Erro ao carregar as amostras.");
      })
      .finally(() => !cancelled && setIsFetching(false));

    return () => {
      cancelled = true;
    };
  }, [datasetId, className, search, fileType, page, version, scope]);

  // Ao trocar de classe, a lista da anterior não aparece; ao trocar de página, ela fica até a nova chegar
  return { result: state.scope === scope ? state.result : undefined, error, isFetching };
}
