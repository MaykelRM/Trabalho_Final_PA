import styled from "styled-components";

export const Container = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const DropArea = styled.div<{ $isDragging: boolean }>`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 100%;
  padding: 36px 20px;
  border: 1.5px dashed ${({ $isDragging }) => ($isDragging ? "var(--laranja)" : "#cbd5e1")};
  border-radius: 8px;
  background-color: ${({ $isDragging }) => ($isDragging ? "rgba(181, 72, 23, 0.04)" : "#fafafa")};
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;

  &:hover {
    border-color: var(--laranja);
  }

  strong {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--azul-marinho);
    margin-bottom: 2px;
  }

  span {
    font-size: 0.85rem;
    color: var(--laranja);
    font-weight: 500;
    margin-bottom: 8px;
  }

  small {
    font-size: 0.75rem;
    color: #9ca3af;
  }
`;

export const UploadIcon = styled.div`
  color: var(--laranja);
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 8px;
`;

export const FileListSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  > span {
    font-size: 0.8rem;
    color: var(--texto-cinza);
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;

    /* Delimita a altura e ativa o scroll interno quando ultrapassar */
    max-height: 220px;
    overflow-y: auto;
    padding-right: 4px;
  }

  /* Estilização discreta da barra de rolagem */
  ul::-webkit-scrollbar {
    width: 6px;
  }

  ul::-webkit-scrollbar-track {
    background: transparent;
  }

  ul::-webkit-scrollbar-thumb {
    background-color: var(--borda);
    border-radius: 4px;
  }

  li {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    background-color: var(--fundo);
    border: 1px solid var(--borda);
    border-radius: 6px;
    font-size: 0.85rem;
    color: var(--azul-marinho);
    flex-shrink: 0;

    div {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;

      span:last-child {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    button {
      background: none;
      border: none;
      color: var(--texto-cinza);
      font-size: 1.1rem;
      line-height: 1;
      cursor: pointer;
      padding: 2px 6px;

      &:hover {
        color: var(--azul-marinho);
      }
    }
  }
`;