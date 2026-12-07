import styled from "styled-components";
import { Button } from "../form/Button";

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Panel = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 10px;
  background: var(--fundo-cartao);

  section {
    padding-bottom: 12px;
    border-bottom: 1px solid var(--borda);
  }

  section:last-of-type {
    border-bottom: none;
  }

  h2 {
    margin: 0 0 4px;
    font-size: 15px;
    color: var(--azul-marinho);
  }

  h3 {
    margin: 0 0 10px;
    font-size: 10px;
    text-transform: uppercase;
    color: var(--texto-cinza);
  }

  small {
    font-size: 10px;
    color: var(--texto-cinza);
    overflow-wrap: anywhere;
  }

  dl {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin: 0;
    font-size: 11px;
  }

  dt {
    color: var(--texto-cinza);
  }

  dd {
    margin: 0;
    font-weight: 600;
    color: var(--azul-marinho);
  }
`;

export const ClassTag = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 4px;
  background: var(--fundo-input);
  font-size: 11px;
  font-weight: 600;
  color: var(--azul-marinho);
`;

export const ActionButton = styled(Button)`
  && {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    color: #ffffff;
    border-color: var(--borda);
    background-color: var(--azul-marinho);
  }
`;

export const DeleteButton = styled(ActionButton)`
  && {
    background: #d96b66;
    border-color: #d96b66;
    color: #ffffff;
  }
`;
