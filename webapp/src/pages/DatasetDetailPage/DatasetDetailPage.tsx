import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Button } from "../../components/form/Button";
import { SelectField } from "../../components/form/SelectField";
import { TextField } from "../../components/form/TextField";
import GalleryCard from "../../components/GalleryCard";
import { useDatasetDetail } from "../../hooks/useDatasetDetail";
import { deleteDataset } from "../../services/datasetService";
import { buildMediaUrl } from "../../services/sampleService";
import {
  formatDate,
  formatNumber,
  getStats,
  INITIAL_SAMPLE_FILTERS,
  SAMPLE_SORT_OPTIONS,
  SAMPLES_PER_PAGE,
  TYPE_OPTIONS,
  type SampleFilters,
} from "../../utils/datasetDetail.utils";
import { getVisiblePageNumbers } from "../../utils/datasetsPage.utils";
import { useToast } from "../../hooks/useToast";
import * as S from "./styles";

export default function DatasetDetailPage() {
  const { datasetId } = useParams();
  const navigate = useNavigate();
  const [draft, setDraft] = useState<SampleFilters>(INITIAL_SAMPLE_FILTERS);
  const [filters, setFilters] = useState<SampleFilters>(INITIAL_SAMPLE_FILTERS);
  const [page, setPage] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);

  const toast = useToast();

  const { dataset, datasetError, result, filesError, isFetching } = useDatasetDetail(
    datasetId,
    filters,
    page
  );

  useEffect(() => {
    if (filesError) toast.error(filesError);
  }, [filesError, toast]);

  if (datasetError) return <S.Message>{datasetError}</S.Message>;
  if (!dataset) return <S.Message>Carregando dataset...</S.Message>;

  const samples = result?.datasetFiles ?? [];
  const totalSamples = result?.total_arquivos ?? 0;
  const totalPages = Math.max(1, result?.total_paginas ?? 1);
  const start = (page - 1) * SAMPLES_PER_PAGE;

  const classItems = [
    { value: "ALL", label: "Todas as classes", total: dataset.total_samples },
    ...dataset.classes.map((c) => ({ value: c.name, label: c.name, total: c.total_samples })),
  ];

  function updateDraft(changes: Partial<SampleFilters>) {
    setDraft((prev) => ({ ...prev, ...changes }));
  }

  // Busca, tipo e ordenação: só valem ao clicar em "Filtrar" ou apertar Enter
  function applyDraft() {
    const { search, fileType, sort } = draft;
    setFilters((prev) => ({ ...prev, search: search.trim(), fileType, sort }));
    setPage(1);
  }

  // Classe e reutilizadas: aplicadas no próprio clique
  function applyNow(changes: Partial<SampleFilters>) {
    setFilters((prev) => ({ ...prev, ...changes }));
    setPage(1);
  }

  async function handleDelete() {
    if (!dataset || !window.confirm(`Excluir o dataset "${dataset.name}"?`)) return;

    try {
      setIsDeleting(true);
      await deleteDataset(dataset.id);
      toast.success(`Dataset "${dataset.name}" excluído.`);
      navigate("/datasets");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao excluir dataset.");
      setIsDeleting(false);
    }
  }

  const mediaLabel = [dataset.has_images && "Imagens", dataset.has_videos && "Vídeos"]
    .filter(Boolean)
    .join(" e ");

  return (
    <S.Page>
      <S.Breadcrumb>
        <Link to="/datasets">Datasets</Link> / <span>{dataset.name}</span>
      </S.Breadcrumb>

      <S.Header>
        <div>
          <S.TitleRow>
            <S.Title>{dataset.name}</S.Title>
            {mediaLabel && <S.MediaTag>{mediaLabel}</S.MediaTag>}
          </S.TitleRow>
          <S.Description>{dataset.description || "Sem descrição informada."}</S.Description>
          <S.Meta>
            {[dataset.origin, dataset.license, `Atualizado em ${formatDate(dataset.updated_at)}`]
              .filter(Boolean)
              .join(" · ")}
          </S.Meta>
        </div>

        <S.Actions>
          <S.DeleteButton onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Excluindo..." : "Deletar dataset"}
          </S.DeleteButton>
          <Button variant="secondary" onClick={() => navigate(`/datasets/${dataset.id}/editar`)}>
            Editar dataset
          </Button>
        </S.Actions>
      </S.Header>

      <S.StatsGrid>
        {getStats(dataset).map((stat) => (
          <S.StatCard key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </S.StatCard>
        ))}
      </S.StatsGrid>

      <S.Content>
        <S.Sidebar>
          <h2>Classes de ação</h2>
          <p>Explore por movimento</p>

          {classItems.map((item) => (
            <S.ClassButton
              key={item.value}
              type="button"
              $active={filters.className === item.value}
              onClick={() => applyNow({ className: item.value })}
            >
              <span>{item.label}</span>
              <span>{formatNumber(item.total)}</span>
            </S.ClassButton>
          ))}

          <S.ReusedToggle
            type="button"
            aria-pressed={filters.onlyReused}
            onClick={() => applyNow({ onlyReused: !filters.onlyReused })}
          >
            ↗ Classes reutilizadas
          </S.ReusedToggle>
        </S.Sidebar>

        <S.Samples>
          <S.Filters>
            <TextField
              label=""
              aria-label="Buscar amostras"
              placeholder="Buscar nome ou identificador..."
              value={draft.search}
              onChange={(e) => updateDraft({ search: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === "Enter") applyDraft();
              }}
            />
            <SelectField
              label=""
              options={TYPE_OPTIONS}
              value={draft.fileType}
              onChange={(e) =>
                updateDraft({ fileType: e.target.value as SampleFilters["fileType"] })
              }
            />
            <SelectField
              label=""
              options={SAMPLE_SORT_OPTIONS}
              value={draft.sort}
              onChange={(e) => updateDraft({ sort: e.target.value as SampleFilters["sort"] })}
            />
            <S.FilterButton variant="secondary" onClick={applyDraft} disabled={isFetching}>
              Filtrar
            </S.FilterButton>
          </S.Filters>

          <S.ListHeader>
            <h3>{filters.className === "ALL" ? "Todas as amostras" : filters.className}</h3>
            {!isFetching && samples.length > 0 && (
              <span>
                Exibindo {start + 1}–{start + samples.length} de {formatNumber(totalSamples)}
              </span>
            )}
          </S.ListHeader>

          {filesError ? (
            <S.Message>Não foi possível carregar as amostras.</S.Message>
          ) : samples.length === 0 ? (
            <S.Message>
              {isFetching ? "Carregando amostras..." : "Nenhuma amostra encontrada."}
            </S.Message>
          ) : (
            <S.Grid style={{ opacity: isFetching ? 0.65 : 1 }}>
              {samples.map((file) => (
                <GalleryCard
                  key={`${file.file_id}-${file.action_label}`}
                  variant="sample"
                  onClick={() => navigate(`/datasets/${dataset.id}/amostras/${file.file_id}`)}
                  title={file.file_name}
                  actionLabelTag={file.action_label}
                  fileType={file.file_type}
                  mediaUrl={
                    file.file_type === "video"
                      ? `${buildMediaUrl(file.file_path)}#t=0.001`
                      : buildMediaUrl(file.file_path)
                  }
                  reusedFromName={file.is_primary ? null : file.primary_dataset_name}
                />
              ))}
            </S.Grid>
          )}

          <S.Pagination>
            <Button
              variant="secondary"
              disabled={isFetching || page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </Button>
            {getVisiblePageNumbers(page, totalPages).map((num) => (
              <Button
                key={num}
                variant={num === page ? "primary" : "secondary"}
                onClick={() => setPage(num)}
              >
                {num}
              </Button>
            ))}
            <Button
              variant="secondary"
              disabled={isFetching || page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Próxima
            </Button>
          </S.Pagination>
        </S.Samples>
      </S.Content>
    </S.Page>
  );
}
