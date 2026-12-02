import styled from "styled-components";

export const EmptyState = styled.p`
  box-sizing: border-box;
  width: 100%;
  padding: 24px;
  text-align: center;
  font-size: 0.85rem;
  color: var(--texto-cinza);
  background-color: var(--fundo);
  border: 1px solid var(--borda);
  border-radius: 8px;
`;

export const TableWrapper = styled.div`
  box-sizing: border-box;
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--borda);
  border-radius: 8px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;

  th {
    padding: 12px 16px;
    background-color: var(--fundo);
    color: var(--texto-cinza);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    border-bottom: 1px solid var(--borda);
    white-space: nowrap;
  }

  td {
    padding: 12px 16px;
    border-bottom: 1px solid var(--borda);
    color: var(--texto-cinza);
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr {
    cursor: pointer;
    transition: background-color 0.15s;

    &:hover {
      background-color: #fafafa;
    }

    &[data-selected="true"] {
      background-color: rgba(181, 72, 23, 0.04);
    }
  }

  strong {
    color: var(--azul-marinho);
    font-weight: 600;
  }
`;

export const FirstCell = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: var(--azul-marinho);

  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: var(--laranja);
    cursor: pointer;
    flex-shrink: 0;
  }
`;
