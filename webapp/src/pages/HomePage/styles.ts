import styled from "styled-components";

export const PageWrapper = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const PageTitle = styled.h1`
  font-size: 30px;
  font-weight: 700;
  color: var(--azul-marinho);
  margin: 0;
`;

export const PageSubtitle = styled.p`
  font-size: 14px;
  color: var(--texto-cinza);
  margin: 4px 0 0;
`;

export const ActionsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const KpiGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const KpiCard = styled.div`
  background: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 12px;
  padding: 20px 24px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
`;

export const KpiLabel = styled.p`
  font-size: 12px;
  font-weight: 500;
  color: var(--texto-cinza);
  margin: 0;
`;

export const KpiValue = styled.p`
  font-size: 30px;
  font-weight: 700;
  color: var(--azul-marinho);
  margin: 8px 0 0;
`;

export const ChartsGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const FeedbackBox = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
  font-size: 14px;
  color: var(--texto-cinza);
`;

export const ErrorText = styled.p`
  color: #dc2626;
  margin: 0 0 12px;
`;
