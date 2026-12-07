import { useState } from "react";
import { useNavigate } from "react-router";
import type { DatasetOrderBy } from "../../types/dataset";
import { Button } from "../../components/form/Button";
import { TextField } from "../../components/form/TextField";
import { SelectField } from "../../components/form/SelectField";
import GalleryCard from "../../components/GalleryCard";
import {
  getMediaLabel,
  getVisiblePageNumbers,
  INITIAL_FILTERS,
  MEDIA_OPTIONS,
  SORT_OPTIONS,
  type Filters,
  type MediaFilter,
} from "../../utils/datasetsPage.utils";
import { useDatasets } from "../../hooks/useDataset";
import * as S from "./styles";

export default function DatasetsGallery() {
  const navigate = useNavigate();

  const [draft, setDraft] = useState<Filters>(INITIAL_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState<Filters>(INITIAL_FILTERS);
  const [page, setPage] = useState(1);

  const { datasets, coverMap, totalItems, totalPages, initialLoading, isFetching, error } =
    useDatasets(appliedFilters, page);

  const hasItems = datasets.length > 0;

  function updateDraft(changes: Partial<Filters>) {
    setDraft((prev) => ({ ...prev, ...changes }));
  }

  function handleApplyFilters() {
    setPage(1);
    setAppliedFilters({ ...draft, nome: draft.nome.trim() });
  }

  function renderContent() {
    if (!hasItems && initialLoading) return <S.CountLabel>Carregando datasets...</S.CountLabel>;
    if (!hasItems && !isFetching) return <S.CountLabel>Nenhum dataset encontrado.</S.CountLabel>;

    return (
      <S.CardsGrid style={{ opacity: isFetching ? 0.65 : 1, transition: "opacity 160ms ease" }}>
        {datasets.map((ds) => (
          <GalleryCard
            key={ds.id}
            variant="dataset"
            title={ds.name}
            subtitle={ds.description}
            mediaLabel={getMediaLabel(ds)}
            hasImages={ds.has_images}
            hasVideos={ds.has_videos}
            origin={ds.origin}
            coverUrl={coverMap[ds.id]?.url}
            coverType={coverMap[ds.id]?.type}
            totalSamples={ds.total_samples}
            totalClasses={ds.total_classes}
            onClick={() => navigate(`/datasets/${ds.id}`)}
          />
        ))}
      </S.CardsGrid>
    );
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
          placeholder="Buscar por nome do dataset..."
          value={draft.nome}
          onChange={(e) => updateDraft({ nome: e.target.value })}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleApplyFilters();
          }}
        />

        <SelectField
          label=""
          options={MEDIA_OPTIONS}
          value={draft.mediaType}
          placeholder="Todos os formatos"
          onChange={(e) => updateDraft({ mediaType: e.target.value as MediaFilter })}
        />

        <SelectField
          label=""
          options={SORT_OPTIONS}
          value={draft.order_by}
          placeholder="Mais recentes"
          onChange={(e) => updateDraft({ order_by: e.target.value as DatasetOrderBy })}
        />

        <S.FilterButton
          variant="secondary"
          type="button"
          onClick={handleApplyFilters}
          disabled={isFetching}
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

      {renderContent()}

      <S.Pagination>
        <Button
          variant="secondary"
          type="button"
          disabled={isFetching || page <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Anterior
        </Button>

        {getVisiblePageNumbers(page, totalPages).map((num) => (
          <Button
            key={num}
            variant={num === page ? "primary" : "secondary"}
            type="button"
            disabled={isFetching}
            onClick={() => setPage(num)}
            className="filter-button"
          >
            {num}
          </Button>
        ))}

        <Button
          variant="secondary"
          type="button"
          disabled={isFetching || page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Próxima →
        </Button>
      </S.Pagination>
    </S.Page>
  );
}
