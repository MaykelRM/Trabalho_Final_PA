import styled from "styled-components";

export const Origin = styled.div`
  padding: 12px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--laranja) 8%, transparent);

  strong {
    display: flex;
    align-items: center;
    gap: 8px;
    line-height: 1.2;
    font-size: 12px;
    color: var(--laranja);
    margin-bottom: 12px;
  }

  strong img {
    flex-shrink: 0;
  }

  p {
    font-size: 11px;
    line-height: 1.2;
    margin: 0;
    color: var(--texto-cinza);
  }
`;
