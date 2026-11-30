import styled, { css, keyframes } from "styled-components";
import type { ToastType } from "../../../contexts/ToastContext";

const fadeInOut = keyframes`
  0% {
    opacity: 0;
    transform: translateY(12px);
  }
  8% {
    opacity: 1;
    transform: translateY(0);
  }
  90% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(12px);
  }
`;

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
  border: 1px solid var(--borda);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  font-size: 0.875rem;
  font-weight: 500;

  /* Aplica a animação ease sincronizada com os 4 segundos */
  animation: ${fadeInOut} 4s ease forwards;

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
