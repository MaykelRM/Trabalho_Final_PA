import styled from "styled-components";

export const Card = styled.section`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: auto;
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

export const ChartWrapper = styled.div`
  width: 100%;
  height: 220px;
  margin: 8px 0;

  svg,
  svg *:focus {
    outline: none;
  }
`;

export const EmptyState = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #94a3b8;
`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
`;

export const LegendRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
`;

export const Dot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: ${({ $color }) => $color};
  display: inline-block;
`;

export const MetricValue = styled.p`
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
`;

export const MetricPercent = styled.p`
  font-size: 12px;
  color: #94a3b8;
  margin: 2px 0 0;
`;
