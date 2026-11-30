import { useState, type SubmitEvent } from "react";
import { SelectField } from "../../components/form/SelectField";
import { TextArea } from "../../components/form/TextArea";
import { TextField } from "../../components/form/TextField";
import { Button } from "../../components/form/Button";
import { useToast } from "../../hooks/useToast";
import { createDataset } from "../../services/datasetService";
import { LICENCAS } from "../../data/dataset";
import * as S from "./styles";
import { useNavigate } from "react-router";

export default function NewDatasetPage() {
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [origin, setOrigin] = useState("");
  const [license, setLicense] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function clearForm() {
    setName("");
    setDescription("");
    setOrigin("");
    setLicense("");
  }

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

      await createDataset({
        name: name.trim(),
        description: description.trim(),
        origin: origin.trim(),
        license,
      });

      clearForm();
      toast.success("Dataset cadastrado com sucesso!");
    } catch {
      toast.error("Erro ao cadastrar o dataset.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleCancel() {
    clearForm();
    navigate("/datasets");
  }

  return (
    <S.Container>
      <S.TitleArea>
        <h1>Cadastrar dataset</h1>
        <p>Crie a coleção. As amostras podem ser adicionadas depois.</p>
      </S.TitleArea>

      <S.Card id="dataset-form" onSubmit={handleSubmit} noValidate>
        <h2>Sobre o dataset</h2>
        <p>Identifique a coleção e a origem dos seus dados.</p>

        <S.Wrapper>
          <TextField
            label="Nome do Dataset"
            required={true}
            placeholder="Ex.: HAR — Atividades do cotidiano"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </S.Wrapper>

        <S.Wrapper>
          <TextArea
            label="Descrição"
            required={false}
            placeholder="Descreva o objetivo, o contexto e as ações presentes neste dataset..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </S.Wrapper>

        <S.Wrapper $columns={2}>
          <TextField
            label="Instituição / origem"
            required={false}
            placeholder="Ex.: Laboratório de Visão Computacional"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          />
          <SelectField
            label="Licença de uso"
            required={true}
            options={LICENCAS}
            value={license}
            onChange={(e) => setLicense(e.target.value)}
          />
        </S.Wrapper>

        <p>Mantenha a origem dos dados documentada para uma pesquisa reproduzível.</p>
      </S.Card>

      <S.ActionsRow>
        <span>* Campos obrigatórios</span>
        <div>
          <Button
            variant="secondary"
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>

          <Button
            variant="primary"
            type="submit"
            form="dataset-form"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Cadastrando..." : "Cadastrar dataset"}
          </Button>
        </div>
      </S.ActionsRow>

      <p>Depois do cadastro, use “Cadastrar amostras” para enviar ou reutilizar arquivos.</p>
    </S.Container>
  );
}
