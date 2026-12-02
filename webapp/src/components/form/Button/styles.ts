import styled, { css } from "styled-components";

export const Button = styled.button<{ $variant: "primary" | "secondary" }>`
  padding: 10px 20px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: filter 0.2s, background-color 0.2s;

  ${({ $variant }) =>
    $variant === "primary"
      ? css`
          background-color: var(--laranja);
          color: #ffffff;
          border: 1px solid var(--laranja);

          &:hover {
            filter: brightness(0.92);
          }
        `
      : css`
          background-color: var(--fundo-cartao);
          color: var(--azul-marinho);
          border: 1px solid var(--borda);

          &:hover {
            background-color: var(--fundo);
          }
        `}
`;
