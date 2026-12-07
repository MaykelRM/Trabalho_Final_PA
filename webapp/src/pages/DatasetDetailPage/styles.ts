import styled from "styled-components";
import { Button } from "../../components/form/Button";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px 32px 32px;
`;

export const Message = styled.p`
  margin: 0;
  padding: 16px;
  font-size: 13px;
  color: var(--texto-cinza);
`;

export const Breadcrumb = styled.nav`
  font-size: 12px;
  color: var(--texto-cinza);

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export const Header = styled.header`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: flex-start;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  color: var(--azul-marinho);
`;

export const MediaTag = styled.span`
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--borda);
  font-size: 11px;
  font-weight: 600;
  color: var(--laranja);
  background-color: #fff0e5;
`;

export const Description = styled.p`
  margin: 8px 0;
  font-size: 13px;
  color: var(--texto-cinza);
`;

export const Meta = styled.p`
  margin: 0;
  font-size: 11px;
  color: var(--texto-cinza);
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: flex-start;
  }
`;

export const DeleteButton = styled(Button)`
  && {
    background: #d96b66;
    border-color: #d96b66;
    color: #ffffff;
  }
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--borda);
`;

export const StatCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--fundo-cartao);

  strong {
    font-size: 23px;
    color: var(--azul-marinho);
  }

  span {
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 220px 1fr;
  align-items: start;
  gap: 20px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 10px;
  border-radius: 8px;
  background: var(--fundo-cartao);

  h2,
  p {
    margin: 0;
    padding: 0 6px;
  }

  h2 {
    font-size: 14px;
    color: var(--azul-marinho);
  }

  p {
    margin-bottom: 8px;
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const ClassButton = styled.button<{ $active: boolean }>`
  display: flex;
  justify-content: space-between;
  text-align: start;
  gap: 8px;
  padding: 10px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "var(--azul-marinho)" : "transparent")};
  color: ${({ $active }) => ($active ? "#ffffff" : "var(--azul-marinho)")};
`;

export const ReusedToggle = styled.button`
  align-self: flex-start;
  margin-top: 16px;
  padding: 5px 10px;
  border: 1px solid var(--borda);
  border-radius: 6px;
  background: #fff0e5;
  font-size: 11px;
  font-weight: 600;
  color: var(--laranja);
  cursor: pointer;

  &[aria-pressed="true"] {
    border-color: var(--laranja);
  }
`;

export const Samples = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`;

export const Filters = styled.div`
  display: grid;
  grid-template-columns: 1fr 160px 160px auto;
  align-items: end;
  gap: 8px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const FilterButton = styled(Button)`
  && {
    height: 44px;
  }
`;

export const ListHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;

  h3 {
    margin: 0;
    font-size: 13px;
    color: var(--azul-marinho);
  }

  span {
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  @media (max-width: 650px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;
