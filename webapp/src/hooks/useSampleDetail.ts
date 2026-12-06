import { useEffect, useState } from "react";
import type { DatasetDetail } from "../types/dataset";
import type { DatasetFileItem } from "../types/sample";
import type { SampleDetailResponse } from "../types/sampleDetail";
import { getDatasetById } from "../services/datasetService";
import { buildMediaUrl } from "../services/sampleService";
import { getDatasetLinks, getSampleDetail } from "../services/sampleDetailService";

type Collection = {
  key: string;
  dataset?: DatasetDetail;
  links?: DatasetFileItem[];
  error?: string;
};

type Current = { key: string; detail?: SampleDetailResponse; error?: string };

function getMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Erro ao buscar a amostra.";
}

// Baixa e decodifica a imagem antes de ela aparecer na tela
function preloadImage(item?: DatasetFileItem): Promise<void> {
  if (!item || item.file_type !== "image") return Promise.resolve();

  const image = new Image();
  image.src = buildMediaUrl(item.file_path);
  return image.decode().catch(() => undefined);
}

export function useSampleDetail(datasetId = "", fileId = "") {
  const [version, setVersion] = useState(0);
  const [collection, setCollection] = useState<Collection>({ key: "" });
  const [current, setCurrent] = useState<Current>({ key: "" });

  const collectionKey = `${datasetId}/${version}`;
  const currentKey = `${collectionKey}/${fileId}`;

  // Carregado uma vez por dataset; navegar entre amostras não repete a busca
  useEffect(() => {
    let cancelled = false;
    const key = collectionKey;

    Promise.all([getDatasetById(datasetId), getDatasetLinks(datasetId)])
      .then(([dataset, links]) => !cancelled && setCollection({ key, dataset, links }))
      .catch((err) => !cancelled && setCollection({ key, error: getMessage(err) }));

    return () => {
      cancelled = true;
    };
  }, [datasetId, collectionKey]);

  useEffect(() => {
    if (collection.key !== collectionKey || !collection.links) return;
    let cancelled = false;
    const key = currentKey;

    const links = collection.links;

    getSampleDetail(links, fileId)
      .then(async (detail) => {
        await preloadImage(detail.sample);
        if (cancelled) return;
        setCurrent({ key, detail });

        // adianta as vizinhas para a próxima troca
        [detail.previous_id, detail.next_id].forEach((id) => {
          void preloadImage(links.find((link) => link.file_id === id));
        });
      })
      .catch((err) => !cancelled && setCurrent({ key, error: getMessage(err) }));

    return () => {
      cancelled = true;
    };
  }, [collection, collectionKey, currentKey, fileId]);

  const isCollectionReady = collection.key === collectionKey;
  const error = isCollectionReady
    ? (collection.error ?? (current.key === currentKey ? current.error : undefined))
    : undefined;

  // A amostra anterior continua na tela até a nova ficar pronta
  const isSameDataset = collection.dataset?.id === datasetId;
  const detail = !error && isSameDataset ? current.detail : undefined;
  const isPending = !error && (!isCollectionReady || current.key !== currentKey);

  return {
    dataset: collection.dataset,
    detail,
    error,
    isLoading: isPending && !detail, // só na primeira carga
    isChanging: isPending,
    reload: () => setVersion((v) => v + 1),
  };
}
