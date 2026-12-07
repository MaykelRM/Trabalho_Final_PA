import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ClassList } from "../../components/ClassList";
import { Button } from "../../components/form/Button";
import { SelectField } from "../../components/form/SelectField";
import { TextField } from "../../components/form/TextField";
import { ReusedSources } from "../../components/ReusedSources";
import { SamplesTable } from "../../components/SamplesTable";
import { useClassOverview } from "../../hooks/useClassOverview";
import { useClassSamples } from "../../hooks/useClassSamples";
import { useEditableDataset } from "../../hooks/useEditableDataset";
import { useStagedChanges } from "../../hooks/useStagedChanges";
import { useToast } from "../../hooks/useToast";
import { applyClassChanges } from "../../services/classEditorService";
import type { DatasetDetail, MediaType } from "../../types/dataset";
import {
  buildChanges,
  countChanges,
  countClassChanges,
  describeMedia,
  getRemovalStatus,
  getRenamedTo,
} from "../../utils/classEditor.utils";
import { formatNumber, TYPE_OPTIONS } from "../../utils/datasetDetail.utils";
import * as Base from "../NewSamplesPage/styles";
import * as S from "./styles";

export default function EditDatasetSamplesPage() {
  const { datasetId } = useParams();
  const { dataset, error, version, reload } = useEditableDataset(datasetId);

  if (!dataset) return <S.Container>{error ?? "Carregando dataset..."}</S.Container>;

  return <SamplesEditor key={dataset.id} dataset={dataset} version={version} reload={reload} />;
}

type EditorProps = { dataset: DatasetDetail; version: number; reload: () => void };

function SamplesEditor({ dataset, version, reload }: EditorProps) {
  const toast = useToast();
  const navigate = useNavigate();
  const { staged, rename, setFilesRemoved, setSourceRemoved, reset } = useStagedChanges();

  const [selectedClass, setSelectedClass] = useState<string>();
  const [page, setPage] = useState(1);
  // o que o usuário está editando nos filtros
  const [draftSearch, setDraftSearch] = useState("");
  const [draftType, setDraftType] = useState<"ALL" | MediaType>("ALL");
  // o que foi aplicado com "Filtrar" e vai para a API
  const [appliedSearch, setAppliedSearch] = useState("");
  const [fileType, setFileType] = useState<"ALL" | MediaType>("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const activeData = dataset.classes.find((c) => c.name === selectedClass) ?? dataset.classes[0];
  const activeClass = activeData?.name ?? "";
  const changes = staged[activeClass];
  const pending = countChanges(staged);
  const datasetPath = `/datasets/${dataset.id}`;

  const { overview, error: overviewError } = useClassOverview(dataset.id, activeClass, version);
  const {
    result,
    error: filesError,
    isFetching,
  } = useClassSamples(dataset.id, activeClass, appliedSearch, fileType, page, version);

  const files = result?.datasetFiles ?? [];
  const totalFiles = result?.total_arquivos ?? 0;
  const totalPages = Math.max(1, result?.total_paginas ?? 1);
  const start = (page - 1) * (result?.limite ?? 0);

  // Depois de salvar remoções, a página atual pode deixar de existir
  useEffect(() => {
    if (result && result.total_paginas > 0 && page > result.total_paginas) {
      setPage(result.total_paginas);
    }
  }, [result, page]);

  useEffect(() => {
    if (overviewError) toast.error(overviewError);
  }, [overviewError, toast]);

  useEffect(() => {
    if (filesError) toast.error(filesError);
  }, [filesError, toast]);

  // Avisa antes de fechar a aba com alterações pendentes
  useEffect(() => {
    if (pending === 0) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [pending]);

  function handleApplyFilters() {
    setAppliedSearch(draftSearch.trim());
    setFileType(draftType);
    setPage(1);
  }

  function handleSelectClass(name: string) {
    setSelectedClass(name);
    setPage(1);
    setDraftSearch("");
    setDraftType("ALL");
    setAppliedSearch("");
    setFileType("ALL");
    setSelectedIds([]);
  }

  function handleToggleRow(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  function handleToggleAll() {
    const ids = files.map((f) => f.file_id);
    const allSelected = ids.length > 0 && ids.every((id) => selectedIds.includes(id));

    setSelectedIds((prev) =>
      allSelected ? prev.filter((id) => !ids.includes(id)) : Array.from(new Set([...prev, ...ids]))
    );
  }

  function handleRemoveSelected() {
    setFilesRemoved(activeClass, selectedIds, true);
    setSelectedIds([]);
  }

  function handleLeave(path: string) {
    if (pending > 0 && !window.confirm("Descartar as alterações não salvas?")) return;
    navigate(path);
  }

  async function handleSave() {
    const empty = Object.entries(staged).find(
      ([, c]) => c.newName !== undefined && !c.newName.trim()
    );
    if (empty) {
      toast.error(`Informe o nome da classe "${empty[0]}".`);
      return;
    }

    const payload = buildChanges(staged);
    if (payload.length === 0) return;

    // a API não impede dois nomes iguais, então a conferência é feita aqui
    const taken = new Set(dataset.classes.map((c) => c.name));
    const newNames = payload.flatMap((c) => (c.new_name ? [c.new_name] : []));
    const clash = newNames.find((name, i) => taken.has(name) || newNames.indexOf(name) !== i);
    if (clash) {
      toast.error(`Já existe uma classe chamada "${clash}".`);
      return;
    }

    try {
      setIsSaving(true);
      await applyClassChanges(dataset.id, payload);

      // se a classe aberta foi renomeada, continua nela com o novo nome
      const renamedTo = payload.find((c) => c.class_name === activeClass)?.new_name;
      if (renamedTo) setSelectedClass(renamedTo);

      reset();
      setSelectedIds([]);
      reload();
      toast.success("Alterações salvas com sucesso!");
    } catch (err) {
      reload(); // parte das operações pode ter sido aplicada
      toast.error(err instanceof Error ? err.message : "Erro ao salvar as alterações.");
    } finally {
      setIsSaving(false);
    }
  }

  const classItems = dataset.classes.map((c) => ({
    name: c.name,
    label: getRenamedTo(c.name, staged[c.name]) ?? c.name,
    total: c.total_samples,
    changed: countClassChanges(c.name, staged[c.name]) > 0,
  }));

  if (!activeData) {
    return <S.Container>Este dataset ainda não tem classes cadastradas.</S.Container>;
  }

  return (
    <S.Container>
      <S.Breadcrumb>
        <Link to="/datasets">Datasets</Link> / <Link to={datasetPath}>{dataset.name}</Link> /{" "}
        <span>Editar amostras</span>
      </S.Breadcrumb>

      <Base.TitleArea>
        <h1>Editar amostras por classe</h1>
        <p>Organize as classes e revise as imagens e os vídeos já cadastrados.</p>
      </Base.TitleArea>

      <S.DatasetBar>
        <div>
          <small>Dataset em edição</small>
          <h2>{dataset.name}</h2>
        </div>
        <S.Row>
          <S.Badge>{formatNumber(dataset.total_samples)} amostras</S.Badge>
          <S.Badge>{dataset.classes.length} classes</S.Badge>
          <S.Badge>{describeMedia(dataset.total_images, dataset.total_videos)}</S.Badge>
          <Button variant="secondary" onClick={() => handleLeave(datasetPath)}>
            Ver dataset →
          </Button>
        </S.Row>
      </S.DatasetBar>

      <S.Layout>
        <ClassList items={classItems} active={activeClass} onSelect={handleSelectClass} />

        <S.Main>
          <Base.Card>
            <S.CardTitle>
              <h2>{getRenamedTo(activeClass, changes) ?? activeClass}</h2>
              <S.Row>
                <S.Badge>{formatNumber(activeData.total_samples)} amostras</S.Badge>
                {overview && <S.Badge>{describeMedia(overview.images, overview.videos)}</S.Badge>}
              </S.Row>
            </S.CardTitle>

            <TextField
              label="Nome da classe"
              required
              value={changes?.newName ?? activeClass}
              onChange={(e) => rename(activeClass, e.target.value)}
            />
          </Base.Card>

          <Base.Card>
            <S.CardTitle>
              <h2>Amostras cadastradas</h2>
              <S.Badge>{formatNumber(activeData.total_samples)} arquivos</S.Badge>
            </S.CardTitle>

            <S.Toolbar>
              <TextField
                label=""
                aria-label="Buscar amostras"
                placeholder="Buscar nome ou identificador..."
                value={draftSearch}
                onChange={(e) => setDraftSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleApplyFilters();
                }}
              />
              <SelectField
                label=""
                options={TYPE_OPTIONS}
                value={draftType}
                onChange={(e) => setDraftType(e.target.value as "ALL" | MediaType)}
              />
              <S.FilterButton
                variant="secondary"
                onClick={handleApplyFilters}
                disabled={isFetching}
              >
                Filtrar
              </S.FilterButton>
            </S.Toolbar>

            {selectedIds.length > 0 && (
              <S.SelectionBar>
                <strong>
                  {selectedIds.length}{" "}
                  {selectedIds.length === 1 ? "amostra selecionada" : "amostras selecionadas"}
                </strong>
                <S.RemoveButton type="button" onClick={handleRemoveSelected}>
                  Remover do conjunto
                </S.RemoveButton>
              </S.SelectionBar>
            )}

            <SamplesTable
              files={files}
              isFetching={isFetching}
              selectedIds={selectedIds}
              getStatus={(file) => getRemovalStatus(file, changes)}
              onToggleRow={handleToggleRow}
              onToggleAll={handleToggleAll}
              onRemove={(id) => setFilesRemoved(activeClass, [id], true)}
              onRestore={(id) => setFilesRemoved(activeClass, [id], false)}
            />

            <S.Pagination>
              <span>
                {files.length > 0
                  ? `Exibindo ${start + 1}–${start + files.length} de ${formatNumber(totalFiles)} amostras`
                  : ""}
              </span>
              <div>
                <Button
                  variant="secondary"
                  disabled={isFetching || page <= 1}
                  onClick={() => setPage(page - 1)}
                >
                  Anterior
                </Button>
                <Button
                  variant="secondary"
                  disabled={isFetching || page >= totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Próxima
                </Button>
              </div>
            </S.Pagination>
          </Base.Card>

          <Base.Card>
            <Base.CardHeader>
              <h2>Amostras de outros datasets</h2>
            </Base.CardHeader>

            <ReusedSources
              sources={overview?.sources ?? []}
              removedIds={changes?.removedSources ?? []}
              onChange={(id, removed) => setSourceRemoved(activeClass, id, removed)}
            />
          </Base.Card>
        </S.Main>
      </S.Layout>

      <S.ActionBar>
        <div>
          <strong>Alterações em {dataset.name}</strong>
          <span>
            {pending > 0 &&
              `${pending} ${pending === 1 ? "alteração pendente" : "alterações pendentes"}. `}
            Renomeações e remoções serão aplicadas somente ao salvar.
          </span>
        </div>
        <div>
          <Button variant="secondary" onClick={() => handleLeave(datasetPath)} disabled={isSaving}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={isSaving || pending === 0}>
            {isSaving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </S.ActionBar>
    </S.Container>
  );
}
