import styled from "styled-components";

export const ChartCard = styled.div`
  background: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const CardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
`;

export const Title = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
`;

export const Subtitle = styled.p`
  font-size: 14px;
  color: #64748b;
  margin: 4px 0 0;
`;

export const SelectBox = styled.div`
  width: 190px;
  flex-shrink: 0;

  button {
    height: 36px;
    padding: 0 12px;
    font-size: 13px;
    border-radius: 8px;
  }

  ul {
    right: 0;
    left: auto;
    min-width: 100%;
    width: max-content;
    font-size: 13px;
  }
`;

export const ChartContainer = styled.div`
  width: 100%;
  height: 288px;

  svg,
  svg *:focus {
    outline: none;
  }
`;
