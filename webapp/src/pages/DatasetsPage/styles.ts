import styled from "styled-components";
import { Button } from "../../components/form/Button";

export const Page = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const TopHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  color: var(--azul-marinho);
  letter-spacing: -0.02em;
`;

export const Subtitle = styled.p`
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--texto-cinza);
`;

export const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 185px 185px auto;
  gap: 12px;
  align-items: end;

  label > span:empty,
  > div > label:empty {
    display: none;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    align-items: stretch;
  }
`;

export const FilterButton = styled(Button)`
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const CountLabel = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--azul-marinho);
`;

export const CardsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
`;
