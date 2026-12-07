import styled from "styled-components";

export const Item = styled.div<{ $removed: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--laranja) 8%, transparent);
  opacity: ${({ $removed }) => ($removed ? 0.55 : 1)};

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: 13px;
    color: var(--laranja);
    text-decoration: ${({ $removed }) => ($removed ? "line-through" : "none")};
  }

  span {
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const LinkButton = styled.button`
  padding: 0;
  border: none;
  background: transparent;
  font-size: 11px;
  font-weight: 600;
  color: #d96b66;
  cursor: pointer;
`;

export const Note = styled.p`
  margin: 0;
  font-size: 11px;
  color: var(--texto-cinza);
`;
