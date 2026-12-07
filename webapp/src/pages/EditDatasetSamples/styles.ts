import styled from "styled-components";
import { Button } from "../../components/form/Button";

export const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 0 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: var(--texto-cinza);
`;

export const Message = styled.p`
  padding: 16px;
  font-size: 13px;
  color: var(--texto-cinza);
`;

export const Breadcrumb = styled.nav`
  font-size: 12px;

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export const DatasetBar = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px 20px;
  border: 1px solid var(--borda);
  border-radius: 10px;
  background: var(--fundo-cartao);

  small {
    font-size: 10px;
    text-transform: uppercase;
  }

  h2 {
    margin: 4px 0 0;
    font-size: 18px;
    color: var(--azul-marinho);
  }
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Badge = styled.span`
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--fundo-input);
  font-size: 11px;
  white-space: nowrap;
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  align-items: start;
  gap: 20px;

  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Main = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
`;

export const CardTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;

  h2 {
    margin: 0;
    font-size: 18px;
    color: var(--azul-marinho);
  }
`;

export const Toolbar = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px auto;
  align-items: end;
  gap: 8px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const FilterButton = styled(Button)`
  height: 44px;
`;

export const SelectionBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--azul-marinho) 8%, transparent);

  strong {
    font-size: 12px;
    color: var(--azul-marinho);
  }
`;

export const RemoveButton = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background: color-mix(in srgb, var(--laranja) 12%, transparent);
  font-size: 12px;
  font-weight: 600;
  color: var(--laranja);
  cursor: pointer;
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 11px;

  div {
    display: flex;
    gap: 8px;
  }
`;

export const ActionBar = styled.footer`
  position: sticky;
  bottom: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px 0;
  border-top: 1px solid var(--borda);
  background: var(--fundo);

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: 13px;
    color: var(--azul-marinho);
  }

  span {
    font-size: 11px;
  }

  > div:last-child {
    display: flex;
    gap: 12px;
  }
`;
