import styled from "styled-components";

export const Wrapper = styled.div<{ $busy: boolean }>`
  opacity: ${({ $busy }) => ($busy ? 0.65 : 1)};
  transition: opacity 160ms ease;
`;

export const Name = styled.span<{ $removed: boolean }>`
  text-decoration: ${({ $removed }) => ($removed ? "line-through" : "none")};
  opacity: ${({ $removed }) => ($removed ? 0.5 : 1)};
`;

export const Reused = styled.span`
  color: var(--laranja);
`;

export const Muted = styled.span`
  font-size: 11px;
  color: var(--texto-cinza);
`;

export const LinkButton = styled.button<{ $danger?: boolean }>`
  padding: 0;
  border: none;
  background: transparent;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  color: ${({ $danger }) => ($danger ? "#d96b66" : "var(--azul-marinho)")};
`;
