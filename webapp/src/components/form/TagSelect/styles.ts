import styled from "styled-components";

export const Label = styled.div`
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
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  width: 100%;
  padding: 6px 12px;
  background-color: var(--fundo);
  border: 1px solid var(--borda);
  border-radius: 6px;
  transition: border-color 0.2s, background-color 0.2s;

  &:focus-within {
    background-color: var(--fundo-cartao);
    border-color: var(--laranja);
  }

  select {
    flex: 1;
    min-width: 140px;
    border: none;
    background: transparent;
    font-family: var(--sans);
    font-size: 0.85rem;
    color: var(--texto-cinza);
    cursor: pointer;

    &:focus {
      outline: none;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }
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
