import { useEffect, useState, type SubmitEvent } from "react";
import { SelectField } from "../../components/form/SelectField";
import { TextField } from "../../components/form/TextField";
import { Button } from "../../components/form/Button";
import { FileDropzone } from "../../components/form/FileDropZone";
import { TagSelect } from "../../components/form/TagSelect";
import { SelectableTable } from "../../components/SelectedTable";
import { useToast } from "../../hooks/useToast";
import { getDatasets, getDatasetById } from "../../services/datasetService";
import { addSamplesToDataset } from "../../services/sampleService";
import type { DatasetSummary } from "../../types/dataset";
import type { DatasetClassItem } from "../../types/sample";
import { useNavigate } from "react-router";
import * as S from "./styles";

export default function NewSamplesPage() {
    const toast = useToast();
    const navigate = useNavigate();

    // Dados carregados da API
    const [datasets, setDatasets] = useState<DatasetSummary[]>([]);
    const [availableClasses, setAvailableClasses] = useState<DatasetClassItem[]>([]);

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

    const alreadyLoaded = availableClasses.some((c) => c.dataset_id === sourceId);
    if (!alreadyLoaded) {
        try {
        const detail = await getDatasetById(sourceId);
        const mediaType =
            detail.has_videos && detail.has_images
            ? "Misto"
            : detail.has_videos
            ? "Vídeos"
            : "Imagens";

        const mapped: DatasetClassItem[] = detail.classes.map((cls) => ({
            id: `${detail.id}::${cls.name}`,
            dataset_id: detail.id,
            dataset_name: detail.name,
            name: cls.name,
            media_type: mediaType,
            total_samples: cls.total_samples,
        }));

        setAvailableClasses((prev) => [...prev, ...mapped]);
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

    if (files.length === 0 && selectedClassIds.length === 0) {
        toast.error("Envie arquivos ou selecione pelo menos uma classe para reutilizar.");
        return;
    }

    if (files.length > 0 && !actionLabel.trim()) {
        toast.error("Informe a classe de ação para os arquivos enviados.");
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
            <p>Reutilize classes completas e preserve o vínculo com o dataset de origem.</p>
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
            onClick={() => {
                clearForm();
                navigate("/datasets");
            }}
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

