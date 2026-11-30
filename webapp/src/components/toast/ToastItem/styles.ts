import styled, { css } from "styled-components";
import type { ToastType } from "../../../contexts/ToastContext";

const typeStyles = {
  success: css`
    border-left: 4px solid #16a34a;
  `,
  error: css`
    border-left: 4px solid #dc2626;
  `,
  info: css`
    border-left: 4px solid var(--azul-marinho);
  `,
};

export const Item = styled.div<{ $type: ToastType }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  background-color: var(--fundo-cartao);
  color: var(--azul-marinho);
  border: 2px solid var(--borda);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  font-weight: 500;

  ${({ $type }) => typeStyles[$type]}

  button {
    background: none;
    border: none;
    color: var(--texto-cinza);
    font-size: 1.1rem;
    line-height: 1;
    cursor: pointer;
    padding: 2px 4px;

    &:hover {
      color: var(--azul-marinho);
    }
  }
`;
