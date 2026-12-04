import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { DatasetSummary } from "../../types/dataset";
import { getDatasets } from "../../services/datasetService";
import { getDatasetFiles, resolveCoverUrl } from "../../services/sampleService";
import { Button } from "../../components/form/Button";
import { TextField } from "../../components/form/TextField";
import { SelectField } from "../../components/form/SelectField";
import GalleryCard from "../../components/GalleryCard";
import * as S from "./styles";

type MediaFilter = "ALL" | "BOTH" | "IMAGES" | "VIDEOS";
type SortMode = "RECENT" | "SAMPLES_DESC" | "NAME_ASC";

type AppliedFilters = {
  search: string;
  mediaType: MediaFilter;
  sort: SortMode;
};

const PAGE_SIZE = 8;

const MEDIA_OPTIONS = [
  { value: "ALL", label: "Todos os formatos" },
  { value: "BOTH", label: "Imagens e vídeos" },
  { value: "IMAGES", label: "Apenas imagens" },
  { value: "VIDEOS", label: "Apenas vídeos" },
];

const SORT_OPTIONS = [
  { value: "RECENT", label: "Mais recentes" },
  { value: "SAMPLES_DESC", label: "Maior nº de amostras" },
  { value: "NAME_ASC", label: "Nome (A–Z)" },
];

export default function DatasetsGallery() {
  const navigate = useNavigate();

  const [datasets, setDatasets] = useState<DatasetSummary[]>([]);
  const [coverMap, setCoverMap] = useState<Record<string, string | undefined>>({});
  const [totalItems, setTotalItems] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Rascunho dos filtros (só vai para o backend ao clicar em Filtrar)
  const [draftQuery, setDraftQuery] = useState<string>("");
  const [draftMediaFilter, setDraftMediaFilter] = useState<MediaFilter>("ALL");
  const [draftSortMode, setDraftSortMode] = useState<SortMode>("RECENT");

  // Filtros aplicados na consulta ao backend
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({
    search: "",
    mediaType: "ALL",
    sort: "RECENT",
  });
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    let cancelled = false;

    async function loadPage() {
      try {
        setLoading(true);
        setError(null);

        const res = await getDatasets({
          search: appliedFilters.search,
          mediaType: appliedFilters.mediaType,
          sort: appliedFilters.sort,
          page,
          limit: PAGE_SIZE,
        });

        if (cancelled) return;

        setDatasets(res.datasets);
        setTotalItems(res.total_datasets ?? res.datasets.length);
        setTotalPages(
          res.total_paginas ??
            Math.max(1, Math.ceil((res.total_datasets ?? res.datasets.length) / PAGE_SIZE))
        );

        const coverEntries = await Promise.all(
          res.datasets.map(async (ds) => {
            try {
              const files = await getDatasetFiles(ds.id);
              return [ds.id, resolveCoverUrl(files)] as const;
            } catch {
              return [ds.id, undefined] as const;
            }
          })
        );

        if (!cancelled) {
          setCoverMap((prev) => ({
            ...prev,
            ...Object.fromEntries(coverEntries),
          }));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao carregar datasets");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPage();
    return () => {
      cancelled = true;
    };
  }, [appliedFilters, page]);

  function handleApplyFilters() {
    setPage(1);
    setAppliedFilters({
      search: draftQuery.trim(),
      mediaType: draftMediaFilter,
      sort: draftSortMode,
    });
  }

  return (
    <S.Page>
      <S.TopHeader>
        <div>
          <S.Title>Galeria de datasets</S.Title>
          <S.Subtitle>Imagens e vídeos organizados para descobrir novas perspectivas.</S.Subtitle>
        </div>

        <Button variant="primary" type="button" onClick={() => navigate("/cadastrar/dataset")}>
          + Novo dataset
        </Button>
      </S.TopHeader>

      <S.FiltersGrid>
        <TextField
          label=""
          type="text"
          placeholder="Buscar por nome, classe ou instituição..."
          value={draftQuery}
          onChange={(e) => setDraftQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleApplyFilters();
          }}
        />

        <SelectField
          label=""
          options={MEDIA_OPTIONS}
          value={draftMediaFilter}
          placeholder="Todos os formatos"
          onChange={(e) => setDraftMediaFilter(e.target.value as MediaFilter)}
        />

        <SelectField
          label=""
          options={SORT_OPTIONS}
          value={draftSortMode}
          placeholder="Mais recentes"
          onChange={(e) => setDraftSortMode(e.target.value as SortMode)}
        />

        <S.FilterButton
          variant="secondary"
          type="button"
          onClick={handleApplyFilters}
          disabled={loading}
        >
          Filtrar
        </S.FilterButton>
      </S.FiltersGrid>

      {error ? (
        <S.CountLabel style={{ color: "var(--laranja)" }}>{error}</S.CountLabel>
      ) : (
        <S.CountLabel>
          {totalItems} {totalItems === 1 ? "dataset" : "datasets"}
        </S.CountLabel>
      )}

      {loading ? (
        <S.CountLabel>Carregando datasets...</S.CountLabel>
      ) : (
        <S.CardsGrid>
          {datasets.map((ds) => {
            const mediaLabel =
              ds.has_images && ds.has_videos
                ? "Imagens e vídeos"
                : ds.has_images
                  ? "Imagens"
                  : ds.has_videos
                    ? "Vídeos"
                    : "Sem mídia";

            return (
              <GalleryCard
                key={ds.id}
                variant="dataset"
                title={ds.name}
                subtitle={ds.description}
                mediaLabel={mediaLabel}
                hasImages={ds.has_images}
                hasVideos={ds.has_videos}
                origin={ds.origin}
                coverUrl={coverMap[ds.id]}
                totalSamples={ds.total_samples}
                totalClasses={ds.total_classes}
                onClick={() => navigate(`/datasets/${ds.id}`)}
              />
            );
          })}
        </S.CardsGrid>
      )}

      <S.Pagination>
        <Button
          variant="secondary"
          type="button"
          disabled={loading || page <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Anterior
        </Button>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
          <Button
            key={num}
            variant={num === page ? "primary" : "secondary"}
            type="button"
            disabled={loading}
            onClick={() => setPage(num)}
            className="filter-button"
          >
            {num}
          </Button>
        ))}

        <Button
          variant="secondary"
          type="button"
          disabled={loading || page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Próxima →
        </Button>
      </S.Pagination>
    </S.Page>
  );
}
