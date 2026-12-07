import { useEffect, useState, type SubmitEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Button } from "../../components/form/Button";
import { SelectField } from "../../components/form/SelectField";
import { TextArea } from "../../components/form/TextArea";
import { TextField } from "../../components/form/TextField";
import { LICENCAS } from "../../data/dataset";
import { useToast } from "../../hooks/useToast";
import { getDatasetById, updateDataset } from "../../services/datasetService";
import type { DatasetDetail } from "../../types/dataset";
import { formatNumber } from "../../utils/datasetDetail.utils";
import rightArrowIcon from "../../assets/rightArrowIcon.svg";
import * as S from "./styles";

export default function EditDatasetPage() {
  const { datasetId = "" } = useParams();
  const [dataset, setDataset] = useState<DatasetDetail>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let cancelled = false;

    getDatasetById(datasetId)
      .then((data) => !cancelled && setDataset(data))
      .catch((err) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Erro ao carregar o dataset.");
      });

    return () => {
      cancelled = true;
    };
  }, [datasetId]);

  if (error) return <S.Container>{error}</S.Container>;
  if (!dataset) return <S.Container>Carregando dataset...</S.Container>;

  return <EditDatasetForm key={dataset.id} initial={dataset} />;
}

function EditDatasetForm({ initial }: { initial: DatasetDetail }) {
  const toast = useToast();
  const navigate = useNavigate();

  const [saved, setSaved] = useState(initial);
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description ?? "");
  const [origin, setOrigin] = useState(initial.origin ?? "");
  const [license, setLicense] = useState(initial.license);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const datasetPath = `/datasets/${saved.id}`;
  const isDirty =
    name.trim() !== saved.name ||
    description.trim() !== (saved.description ?? "") ||
    origin.trim() !== (saved.origin ?? "") ||
    license !== saved.license;

  const mediaLabel = [saved.has_images && "Imagens", saved.has_videos && "Vídeos"]
    .filter(Boolean)
    .join(" e ");

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Informe o nome do dataset.");
      return;
    }
    if (!license) {
      toast.error("Selecione uma licença de uso.");
      return;
    }

    try {
      setIsSubmitting(true);

      const updated = await updateDataset(saved.id, {
        name: name.trim(),
        description: description.trim(),
        origin: origin.trim(),
        license,
        has_images: saved.has_images,
        has_videos: saved.has_videos,
      });

      setSaved(updated);
      toast.success("Dataset atualizado com sucesso!");
    } catch {
      toast.error("Erro ao atualizar o dataset.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <S.Container>
      <S.Breadcrumb>
        <Link to="/datasets">Datasets</Link> / <Link to={datasetPath}>{saved.name}</Link> /{" "}
        <span>Editar dataset</span>
      </S.Breadcrumb>

      <S.TitleArea>
        <S.HeaderRow>
          <h1>Editar dataset</h1>
          <S.Status $dirty={isDirty}>{isDirty ? "Alterações não salvas" : "Dados salvos"}</S.Status>
        </S.HeaderRow>
        <p>Atualize as informações da coleção sem alterar as amostras vinculadas.</p>
      </S.TitleArea>

      <S.Card id="dataset-form" onSubmit={handleSubmit} noValidate>
        <h2>Sobre o dataset</h2>
        <p>Revise a identificação, a descrição e os termos de uso da coleção.</p>

        <S.Wrapper>
          <TextField
            label="Nome do dataset"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </S.Wrapper>

        <S.Wrapper>
          <TextArea
            label="Descrição"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </S.Wrapper>

        <S.Wrapper $columns={2}>
          <TextField
            label="Instituição / origem"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          />
          <SelectField
            label="Licença de uso"
            required
            options={LICENCAS}
            value={license}
            onChange={(e) => setLicense(e.target.value)}
          />
        </S.Wrapper>

        <p>Mantenha a origem dos dados documentada para uma pesquisa reproduzível.</p>
      </S.Card>

      <S.LinkedSamples>
        <div>
          <strong>Amostras vinculadas</strong>
          <span>
            {formatNumber(saved.total_samples)} amostras · {saved.classes.length} classes
            {mediaLabel && ` · ${mediaLabel}`}
          </span>
        </div>
        <S.EditSamplesButton
          variant="secondary"
          type="button"
          onClick={() => navigate(`${datasetPath}/amostras/editar`)}
        >
          Editar amostras <img src={rightArrowIcon} alt="Editar Amostras" />
        </S.EditSamplesButton>
      </S.LinkedSamples>

      <S.ActionsRow>
        <span>* Campos obrigatórios</span>
        <div>
          <Button
            variant="secondary"
            type="button"
            onClick={() => navigate(datasetPath)}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button type="submit" form="dataset-form" disabled={isSubmitting || !isDirty}>
            {isSubmitting ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </S.ActionsRow>

      <p>
        As mudanças só serão aplicadas após salvar. Os arquivos e seus vínculos de origem serão
        preservados.
      </p>
    </S.Container>
  );
}
