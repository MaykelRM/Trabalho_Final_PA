import styled from "styled-components";

export const Panel = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 20px 12px;
  border: 1px solid var(--borda);
  border-radius: 10px;
  background: var(--fundo-cartao);

  h2,
  p {
    margin: 0;
    padding: 0 8px;
  }

  h2 {
    font-size: 15px;
    color: var(--azul-marinho);
  }

  p {
    margin-bottom: 10px;
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const Item = styled.button<{ $active: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "var(--azul-marinho)" : "transparent")};
  color: ${({ $active }) => ($active ? "#ffffff" : "var(--azul-marinho)")};
`;

export const Dot = styled.i`
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-left: 8px;
  border-radius: 50%;
  background: var(--laranja);
`;
