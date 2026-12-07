import styled from "styled-components";

export const BigPlay = styled.button`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 10px;
  background: rgba(20, 38, 66, 0.85);
  color: #ffffff;
  font-size: 18px;
  cursor: pointer;
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 14px;
  font-size: 11px;
  color: #ffffff;
  background: var(--azul-marinho);

  button {
    border: none;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  input {
    flex: 1;
    min-width: 0;
    accent-color: var(--laranja);
  }
`;
