import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { SelectField } from "../../components/form/SelectField";
import { TextField } from "../../components/form/TextField";
import { Button } from "../../components/form/Button";
import { FileDropzone } from "../../components/form/FileDropZone";
import { TagSelect } from "../../components/form/TagSelect";
import { SelectableTable } from "../../components/SelectedTable";
import { useToast } from "../../hooks/useToast";
import { getDatasets, getDatasetById, updateDataset } from "../../services/datasetService";
import { addSamplesToDataset } from "../../services/sampleService";
import type { DatasetSummary } from "../../types/dataset";
import type { DatasetClassItem } from "../../types/sample";
import * as S from "./styles";

const VIDEO_EXTENSIONS = ["mp4", "avi", "mov"];
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png"];

export default function NewSamplesPage() {
  const toast = useToast();
  const navigate = useNavigate();

  // Dados carregados da API
  const [datasets, setDatasets] = useState<DatasetSummary[]>([]);
  const [availableClasses, setAvailableClasses] = useState<DatasetClassItem[]>([]);
  const [loadedSourceIds, setLoadedSourceIds] = useState<string[]>([]);

  // Estados do formulário
  const [targetDatasetId, setTargetDatasetId] = useState("");
  const [actionLabel, setActionLabel] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [sourceDatasetIds, setSourceDatasetIds] = useState<string[]>([]);
  const [selectedClassIds, setSelectedClassIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Busca os datasets disponíveis ao abrir a tela
  useEffect(() => {
    let isMounted = true;

    getDatasets()
      .then((res) => {
        if (isMounted) {
          setDatasets(res?.datasets ?? []);
        }
      })
        .catch(() => {
        if (isMounted) {
          setDatasets([]);
          toast.error("Erro ao carregar datasets.");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [toast]);

  // Garante que o destino não apareça selecionado como origem
  function handleTargetChange(newTargetId: string) {
    setTargetDatasetId(newTargetId);
    if (sourceDatasetIds.includes(newTargetId)) {
      handleRemoveSource(newTargetId);
    }
  }

  // Adiciona um dataset de origem e carrega suas classes caso ainda não tenham sido buscadas
  async function handleAddSource(sourceId: string) {
    setSourceDatasetIds((prev) => [...prev, sourceId]);

    if (!loadedSourceIds.includes(sourceId)) {
      try {
        const detail = await getDatasetById(sourceId);
        const mediaType =
          detail.has_videos && detail.has_images
            ? "Misto"
            : detail.has_videos
            ? "Vídeos"
            : "Imagens";

        const mapped: DatasetClassItem[] = (detail.classes ?? []).map((cls) => ({
          id: `${detail.id}::${cls.name}`,
          dataset_id: detail.id,
          dataset_name: detail.name,
          name: cls.name,
          media_type: mediaType,
          total_samples: cls.total_samples,
        }));

        setAvailableClasses((prev) => [...prev, ...mapped]);
        setLoadedSourceIds((prev) => [...prev, sourceId]);
      } catch {
        toast.error("Erro ao carregar classes do dataset de origem.");
      }
    }
  }

  // Remove um dataset de origem e desmarca suas classes
  function handleRemoveSource(sourceId: string) {
    setSourceDatasetIds((prev) => prev.filter((id) => id !== sourceId));
    setSelectedClassIds((prev) =>
      prev.filter((classId) => !classId.startsWith(`${sourceId}::`))
    );
  }

  function handleToggleClass(classId: string) {
    setSelectedClassIds((prev) =>
      prev.includes(classId)
        ? prev.filter((id) => id !== classId)
        : [...prev, classId]
    );
  }

  // Cálculos derivados na renderização
  const possibleOrigins = datasets.filter((ds) => ds.id !== targetDatasetId);

  const visibleClasses = availableClasses.filter(
    (cls) =>
      sourceDatasetIds.includes(cls.dataset_id) &&
      cls.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  function handleToggleAllVisible() {
    const visibleIds = visibleClasses.map((c) => c.id);
    const allVisibleSelected =
      visibleIds.length > 0 && visibleIds.every((id) => selectedClassIds.includes(id));

    if (allVisibleSelected) {
      setSelectedClassIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedClassIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  }

  const selectedClassesData = availableClasses.filter((cls) =>
    selectedClassIds.includes(cls.id)
  );

  const totalReusedSamples = selectedClassesData.reduce(
    (sum, item) => sum + item.total_samples,
    0
  );

  const distinctSourceDatasetsCount = new Set(
    selectedClassesData.map((item) => item.dataset_id)
  ).size;

  function clearForm() {
    setTargetDatasetId("");
    setActionLabel("");
    setFiles([]);
    setSourceDatasetIds([]);
    setSelectedClassIds([]);
    setSearchQuery("");
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!targetDatasetId) {
      toast.error("Selecione o dataset de destino.");
      return;
    }

    if (!actionLabel.trim()) {
      toast.error("Informe a classe de ação de destino.");
      return;
    }

    if (files.length === 0 && selectedClassIds.length === 0) {
      toast.error("Envie arquivos ou selecione pelo menos uma classe para reutilizar.");
      return;
    }

    try {
      setIsSubmitting(true);

      await addSamplesToDataset({
        target_dataset_id: targetDatasetId,
        action_label: actionLabel.trim(),
        files,
        reused_classes: selectedClassesData.map((cls) => ({
          source_dataset_id: cls.dataset_id,
          action_label: cls.name,
        })),
      });

      // Verifica se precisa atualizar has_videos ou has_images do dataset de destino via PUT
      const targetDataset = datasets.find((ds) => ds.id === targetDatasetId);
      if (targetDataset) {
        const uploadedHasVideo = files.some((f) =>
          VIDEO_EXTENSIONS.includes(f.name.split(".").pop()?.toLowerCase() ?? "")
        );
        const uploadedHasImage = files.some((f) =>
          IMAGE_EXTENSIONS.includes(f.name.split(".").pop()?.toLowerCase() ?? "")
        );

        const reusedHasVideo = selectedClassesData.some(
          (c) => c.media_type === "Vídeos" || c.media_type === "Misto"
        );
        const reusedHasImage = selectedClassesData.some(
          (c) => c.media_type === "Imagens" || c.media_type === "Misto"
        );

        const nextHasVideos = targetDataset.has_videos || uploadedHasVideo || reusedHasVideo;
        const nextHasImages = targetDataset.has_images || uploadedHasImage || reusedHasImage;

        if (nextHasVideos !== targetDataset.has_videos || nextHasImages !== targetDataset.has_images) {
          const updated = await updateDataset(targetDataset.id, {
            name: targetDataset.name,
            description: targetDataset.description,
            origin: targetDataset.origin,
            license: targetDataset.license,
            has_videos: nextHasVideos,
            has_images: nextHasImages,
          });

          setDatasets((prev) =>
            prev.map((ds) => (ds.id === updated.id ? { ...ds, has_videos: updated.has_videos, has_images: updated.has_images } : ds))
          );
        }
      }

      // Limpa o cache de classes carregadas para refletir as novas amostras caso reutilize novamente
      setLoadedSourceIds([]);
      setAvailableClasses([]);
      clearForm();
      toast.success("Amostras cadastradas com sucesso!");
    } catch {
      toast.error("Erro ao cadastrar amostras.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <S.Container>
      <S.TitleArea>
        <h1>Cadastrar amostras</h1>
        <p>Envie imagens e vídeos ou reutilize classes de outros datasets.</p>
      </S.TitleArea>

      <form id="samples-form" onSubmit={handleSubmit} noValidate>
        <S.Card>
          <S.Wrapper $columns={2}>
            <SelectField
              label="Dataset de destino"
              required={true}
              options={datasets.map((ds) => ({ value: ds.id, label: ds.name }))}
              value={targetDatasetId}
              onChange={(e) => handleTargetChange(e.target.value)}
            />

            <TextField
              label="Classe de ação"
              required={true}
              placeholder="Ex.: Caminhar"
              value={actionLabel}
              onChange={(e) => setActionLabel(e.target.value)}
            />
          </S.Wrapper>

          <S.HintText>
            As novas amostras serão vinculadas a este dataset e à classe selecionada.
          </S.HintText>
        </S.Card>

        <S.Card>
          <FileDropzone
            files={files}
            onChangeFiles={setFiles}
            acceptedExtensions={["jpg", "jpeg", "png", "mp4", "avi", "mov"]}
            title="Arraste imagens e vídeos aqui"
            subtitle="ou selecione os arquivos"
            helperText="JPG, PNG, MP4, AVI e MOV"
            onInvalidFiles={() =>
              toast.error("Formato inválido. Use JPG, PNG, MP4, AVI ou MOV.")
            }
            onDuplicateFiles={() =>
              toast.info("Arquivos repetidos foram ignorados.")
            }
          />
        </S.Card>

        <S.Card>
          <S.CardHeader>
            <h2>Adicionar amostras de outros datasets</h2>
            <p>Selecione classes de origem para importar suas amostras para a nova classe acima.</p>
          </S.CardHeader>

        <S.Wrapper $columns={2}>
            <TagSelect
              label="Datasets de origem"
              placeholder="Selecionar datasets de origem..."
              options={possibleOrigins.map((ds) => ({ id: ds.id, label: ds.name }))}
              selectedIds={sourceDatasetIds}
              onAdd={handleAddSource}
              onRemove={handleRemoveSource}
            />

            <TextField
              label="Buscar classes"
              placeholder="Buscar pelo nome da ação..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </S.Wrapper>

          <SelectableTable
            data={visibleClasses}
            getRowId={(item) => item.id}
            selectedIds={selectedClassIds}
            onToggleRow={handleToggleClass}
            onToggleAll={handleToggleAllVisible}
            emptyMessage="Nenhuma classe encontrada para os datasets de origem selecionados."
            columns={[
              {
                key: "name",
                header: "CLASSE",
                render: (item) => <span>{item.name}</span>,
              },
              {
                key: "dataset",
                header: "DATASET DE ORIGEM",
                render: (item) => item.dataset_name,
              },
              {
                key: "type",
                header: "TIPO",
                render: (item) => item.media_type,
              },
              {
                key: "samples",
                header: "AMOSTRAS",
                align: "right",
                render: (item) => <strong>{item.total_samples}</strong>,
              },
            ]}
          />

          <S.SummaryText>
            {selectedClassesData.length}{" "}
            {selectedClassesData.length === 1 ? "classe selecionada" : "classes selecionadas"} ·{" "}
            {totalReusedSamples} amostras de {distinctSourceDatasetsCount}{" "}
            {distinctSourceDatasetsCount === 1 ? "dataset" : "datasets"}
          </S.SummaryText>
        </S.Card>
      </form>

      <S.ActionsRow>
        <Button
          variant="secondary"
          type="button"
          onClick={() => navigate(-1)}
          disabled={isSubmitting}
        >
          Cancelar
        </Button>

        <Button
          variant="primary"
          type="submit"
          form="samples-form"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Cadastrando..." : "+ Cadastrar amostras"}
        </Button>
      </S.ActionsRow>
    </S.Container>
  );
}

