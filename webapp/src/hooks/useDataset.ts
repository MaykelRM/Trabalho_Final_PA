import { useEffect, useState } from "react";
import type { DatasetSummary } from "../types/dataset";
import type { DatasetCover } from "../types/sample";
import { getDatasets } from "../services/datasetService";
import { getDatasetFiles, resolveCover } from "../services/sampleService";
import { hasOnlyMedia, PAGE_SIZE, type Filters } from "../utils/datasetsPage.utils";

type CoverMap = Record<string, DatasetCover | undefined>;

async function fetchDatasetsPage({ nome, mediaType, order_by }: Filters, page: number) {
  const fileType = mediaType === "ALL" ? undefined : mediaType;

  const res = await getDatasets({
    nome: nome || undefined,
    file_type: fileType,
    order_by,
    page,
    limit: fileType ? 100 : PAGE_SIZE,
  });

  if (!fileType) {
    return {
      datasets: res.datasets,
      totalItems: res.total_datasets,
      totalPages: Math.max(1, res.total_paginas || 1),
    };
  }

  // Com filtro de mídia, o recorte "somente imagens/vídeos" e a paginação são feitos aqui
  const filtered = res.datasets.filter((ds) => hasOnlyMedia(ds, fileType));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (Math.min(page, totalPages) - 1) * PAGE_SIZE;

  return {
    datasets: filtered.slice(start, start + PAGE_SIZE),
    totalItems: filtered.length,
    totalPages,
  };
}

async function fetchCovers(datasets: DatasetSummary[]): Promise<CoverMap> {
  const entries = await Promise.all(
    datasets.map(async ({ id }) => {
      try {
        const { datasetFiles } = await getDatasetFiles(id, { page: 1, limit: 10 });
        return [id, resolveCover(datasetFiles)] as const;
      } catch {
        return [id, undefined] as const;
      }
    })
  );
  return Object.fromEntries(entries);
}

export function useDatasets(filters: Filters, page: number) {
  const [datasets, setDatasets] = useState<DatasetSummary[]>([]);
  const [coverMap, setCoverMap] = useState<CoverMap>({});
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setIsFetching(true);
        setError(null);

        const result = await fetchDatasetsPage(filters, page);
        if (cancelled) return;

        const covers = await fetchCovers(result.datasets);
        if (cancelled) return;

        setCoverMap((prev) => ({ ...prev, ...covers }));
        setDatasets(result.datasets);
        setTotalItems(result.totalItems);
        setTotalPages(result.totalPages);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao carregar datasets.");
        }
      } finally {
        if (!cancelled) {
          setInitialLoading(false);
          setIsFetching(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [filters, page]);

  return { datasets, coverMap, totalItems, totalPages, initialLoading, isFetching, error };
}
