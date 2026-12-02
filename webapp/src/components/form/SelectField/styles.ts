import styled from "styled-components";

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const Label = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--azul-marinho);

  span {
    color: var(--laranja);
  }
`;

export const Trigger = styled.button<{ $isOpen: boolean; $hasValue: boolean }>`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 44px;
  width: 100%;
  padding: 0 12px;
  font-family: var(--sans);
  font-size: 0.875rem;
  color: ${({ $hasValue }) => ($hasValue ? "var(--azul-marinho)" : "#9ca3af")};
  background-color: ${({ $isOpen }) => ($isOpen ? "var(--fundo-cartao)" : "var(--fundo)")};
  border: 1px solid ${({ $isOpen }) => ($isOpen ? "var(--laranja)" : "var(--borda)")};
  border-radius: 6px;
  box-shadow: ${({ $isOpen }) => ($isOpen ? "0 0 0 3px rgba(181, 72, 23, 0.08)" : "none")};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s, background-color 0.2s, box-shadow 0.2s;

  &:hover {
    border-color: ${({ $isOpen }) => ($isOpen ? "var(--laranja)" : "#cbd5e1")};
  }
`;

export const Chevron = styled.span<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  color: var(--texto-cinza);
  transition: transform 0.2s ease;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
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

    &[data-selected="true"] {
      background-color: rgba(181, 72, 23, 0.1);
      color: var(--laranja);
      font-weight: 600;
    }
  }
`;
