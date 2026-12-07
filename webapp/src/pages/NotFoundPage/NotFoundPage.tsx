import { useNavigate } from "react-router";
import { Button } from "../../components/form/Button";
import * as S from "./styles";

export default function NotFoundPage() {
  const navigate = useNavigate();

  // Se a página foi aberta direto numa aba nova, não há para onde voltar
  function handleBack() {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  }

  return (
    <S.Container>
      <S.Code>404</S.Code>
      <S.Title>Página não encontrada</S.Title>
      <S.Description>O endereço que você acessou não existe ou foi movido.</S.Description>

      <S.Actions>
        <Button variant="secondary" onClick={handleBack}>
          Voltar
        </Button>
        <Button variant="primary" onClick={() => navigate("/")}>
          Ir para o início
        </Button>
      </S.Actions>
    </S.Container>
  );
}
