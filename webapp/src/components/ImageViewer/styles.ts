import styled from "styled-components";

export const ZoomArea = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  overflow: auto;

  img {
    flex-shrink: 0;
    margin: auto;
    object-fit: contain;
  }
`;

export const ZoomBar = styled.div`
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 6px 14px;
  border-radius: 8px;
  background: var(--azul-marinho);
  color: #ffffff;
  font-size: 11px;
  white-space: nowrap;

  button {
    border: none;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }
`;
