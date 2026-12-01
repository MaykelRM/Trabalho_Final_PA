import styled from "styled-components";

export const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;

  form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
`;

export const TitleArea = styled.div`
  margin-bottom: 24px;

  h1 {
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--azul-marinho);
    letter-spacing: -0.02em;
    margin-bottom: 4px;
  }

  p {
    font-size: 0.95rem;
    color: var(--texto-cinza);
  }
`;

export const Card = styled.section`
  box-sizing: border-box;
  width: 100%;
  background-color: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 10px;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 600px) {
    padding: 20px 16px;
  }
`;

export const CardHeader = styled.div`
  h2 {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--azul-marinho);
    margin-bottom: 4px;
  }

  p {
    font-size: 0.875rem;
    color: var(--texto-cinza);
  }
`;

export const Wrapper = styled.div<{ $columns?: number }>`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(${({ $columns = 1 }) => $columns}, minmax(0, 1fr));
  gap: 16px;
  width: 100%;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const HintText = styled.span`
  font-size: 0.78rem;
  color: #6b7280;
  margin-top: -8px;
`;

export const SummaryText = styled.p`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--laranja);
`;

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
`;
