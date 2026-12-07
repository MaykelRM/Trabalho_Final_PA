import styled from "styled-components";
import { Button } from "../../components/form/Button";
export * from "../NewDatasetPage/styles";

export const Breadcrumb = styled.nav`
  margin-bottom: 16px;
  font-size: 12px;

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
`;

export const Status = styled.span<{ $dirty: boolean }>`
  display: flex;
  justify-content: center;
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 6px;
  min-width: 120px;
  font-size: 11px;
  font-weight: 600;
  background-color: #e9eef6;
  border: 2px solid var(--borda);
  color: ${({ $dirty }) => ($dirty ? "var(--laranja)" : "var(--texto-cinza)")};
`;

export const LinkedSamples = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
  padding: 24px 20px;
  border-radius: 10px;
  background-color: #e9eef6;

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: 14px;
    color: var(--azul-marinho);
  }

  span {
    font-size: 12px;
  }
`;

export const EditSamplesButton = styled(Button)`
  && {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
`;
