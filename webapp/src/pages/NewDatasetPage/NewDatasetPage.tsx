import { useNavigate } from "react-router";
import { useState } from "react";
import { SelectField } from "../../components/form/SelectField";
import { TextArea } from "../../components/form/TextArea";
import { TextField } from "../../components/form/TextField";
import { Button } from "../../components/form/Button";
// import { useToast } from "../../hooks/useToast";
import * as S from "./styles"

const LICENCAS = [
  { value: "cc-by-4", label: "CC BY 4.0 (Atribuição)" },
  { value: "cc0", label: "CC0 1.0 (Domínio Público)" },
  { value: "mit", label: "MIT License" },
  { value: "academica", label: "Uso Acadêmico / Pesquisa" },
];

export default function NewDatasetPage() {
    const navigate = useNavigate();
    // const toast = useToast();

    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [instituicao, setInstituicao] = useState("");
    const [licenca, setLicenca] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        console.log({ nome, descricao, instituicao, licenca });
    }
    return (
    <S.Container>
        <S.TitleArea>
            <h1>Cadastar dataset</h1>
            <p>Crie a coleção. As amostras podem ser adicionadas depois.</p>
        </S.TitleArea>

        <S.Card id="dataset-form" onSubmit={handleSubmit}>

            <h2>Sobre o dataset</h2>
            <p>Identifique a coleção e a origem dos seus dados.</p>

            <S.Wrapper>
                <TextField label="Nome do Dataset" required={true} placeholder="Ex.: HAR — Atividades do cotidiano" value={nome} onChange={(e) => setNome(e.target.value)} />
            </S.Wrapper>

            <S.Wrapper>
                <TextArea label="Descrição" required={false} placeholder="Descreva o objetivo, o contexto e as ações presentes neste dataset..." value={descricao} onChange={(e) => setDescricao(e.target.value)} />
            </S.Wrapper>

            <S.Wrapper $columns={2}>
                <TextField label="Instituição / origem" required={false} placeholder="Ex.: Laboratório de Visão Computacional" value={instituicao} onChange={(e) => setInstituicao(e.target.value)} />
                <SelectField label="Licença de uso" required={true} options={LICENCAS} value={licenca} onChange={(e) => setLicenca(e.target.value)} />
            </S.Wrapper>

            <p>Mantenha a origem dos dados documentada para uma pesquisa reproduzível.</p>

        </S.Card>

        <S.ActionsRow>

        <span>* Campos obrigatórios</span>
        <div>
          <Button variant="secondary" onClick={() => navigate("/datasets")}>
            Cancelar
          </Button>


          <Button variant="primary" type="submit" form="dataset-form">
            Cadastrar dataset
          </Button>
        </div>
        
      </S.ActionsRow>

      <p>Depois do cadastro, use “Cadastrar amostras” para enviar ou reutilizar arquivos.</p>

    </S.Container>
);
}