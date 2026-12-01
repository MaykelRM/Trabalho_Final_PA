import styled from "styled-components";

export const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  padding: 16px 0 40px;
  color: var(--texto-cinza);
  background-color: var(--fundo);

  > p {
    font-size: 13px;
    margin-top: 24px;
  }
`;

export const TitleArea = styled.div`
  margin-bottom: 60px;

  h1 {
    color: var(--azul-marinho);
    margin-bottom: 24px;
  }

  p {
    font-size: 16px;
  }
`;

export const Card = styled.form`
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 32px;
  gap: 20px;
  background-color: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 10px;

  @media (max-width: 600px) {
    padding: 20px;
  }

  h2 {
    color: var(--azul-marinho);
    margin: 0;
  }

  p {
    font-size: 13px;
    margin: 0 0 20px 0;
  }
`;

export const Wrapper = styled.div<{ $columns?: number }>`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(${({ $columns = 1 }) => $columns}, minmax(0, 1fr));
  gap: 16px;
  width: 100%;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  gap: 16px;

  span {
    font-size: 0.8rem;
    color: var(--texto-cinza);
  }

  div {
    display: flex;
    gap: 12px;
  }

  @media (max-width: 500px) {
    flex-direction: column;
    align-items: stretch;

    div {
      justify-content: flex-end;
    }
  }
`;
