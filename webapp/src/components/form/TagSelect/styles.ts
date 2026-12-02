import styled from "styled-components";

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;

  > span {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--azul-marinho);
  }
`;

export const Box = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 44px;
  width: 100%;
  padding: 6px 12px;
  background-color: var(--fundo);
  border: 1px solid var(--borda);
  border-radius: 6px;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s, box-shadow 0.2s;

  &:hover {
    border-color: #cbd5e1;
  }

  &[data-open="true"] {
    background-color: var(--fundo-cartao);
    border-color: var(--laranja);
    box-shadow: 0 0 0 3px rgba(181, 72, 23, 0.08);
  }
`;

export const TagsArea = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`;

export const Placeholder = styled.span`
  font-size: 0.85rem;
  color: #9ca3af;
`;

export const Chevron = styled.span<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  color: var(--texto-cinza);
  transition: transform 0.2s ease;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  flex-shrink: 0;
`;

export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background-color: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--azul-marinho);

  button {
    background: none;
    border: none;
    color: var(--texto-cinza);
    font-size: 0.95rem;
    line-height: 1;
    cursor: pointer;
    padding: 0 2px;

    &:hover {
      color: var(--laranja);
    }
  }
`;

export const DropdownList = styled.ul`
  box-sizing: border-box;
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  width: 100%;
  max-height: 220px;
  overflow-y: auto;
  margin: 0;
  padding: 6px;
  list-style: none;
  background-color: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  z-index: 50;

  li {
    padding: 10px 12px;
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--azul-marinho);
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.15s, color 0.15s;

    &:hover {
      background-color: rgba(181, 72, 23, 0.06);
      color: var(--laranja);
    }
  }

  li.empty {
    color: #9ca3af;
    cursor: default;
    text-align: center;

    &:hover {
      background-color: transparent;
      color: #9ca3af;
    }
  }
`;
