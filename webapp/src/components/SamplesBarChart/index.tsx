import React, { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import type { DatasetSummary } from "../../types/dataset";
import { SelectField } from "../form/SelectField";
import { ChartCard, CardHeader, Title, Subtitle, ChartContainer, SelectBox } from "./styles";

interface SamplesBarChartProps {
  datasets: DatasetSummary[];
}

export const SamplesBarChart: React.FC<SamplesBarChartProps> = ({ datasets }) => {
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>("ALL");

  const datasetOptions = useMemo(
    () => [
      { value: "ALL", label: "Todos os datasets" },
      ...datasets.map((ds) => ({
        value: ds.id,
        label: ds.name,
      })),
    ],
    [datasets]
  );

  const chartData = useMemo(() => {
    const sorted = [...datasets].sort((a, b) => b.total_samples - a.total_samples);
    const filtered =
      selectedDatasetId === "ALL" ? sorted : sorted.filter((item) => item.id === selectedDatasetId);

    return filtered.map((item, index) => {
      const isTop = selectedDatasetId === "ALL" && index === 0;
      return {
        id: item.id,
        name: item.name,
        samples: item.total_samples,
        fill: isTop ? "#13233a" : "#7c96b2",
      };
    });
  }, [datasets, selectedDatasetId]);

  return (
    <ChartCard>
      <CardHeader>
        <div>
          <Title>Uma visão dos seus dados</Title>
          <Subtitle>Quantidade de amostras por dataset</Subtitle>
        </div>
        <SelectBox>
          <SelectField
            label=""
            options={datasetOptions}
            value={selectedDatasetId}
            placeholder="Todos os datasets"
            onChange={(e) => setSelectedDatasetId(e.target.value)}
          />
        </SelectBox>
      </CardHeader>

      <ChartContainer>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 24, right: 16, left: -12, bottom: 8 }}>
            <CartesianGrid vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              dy={8}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(value: number) =>
                value >= 1000 ? `${(value / 1000).toFixed(1).replace(".", ",")} mil` : `${value}`
              }
            />
            <Tooltip
              cursor={{ fill: "#f8fafc" }}
              formatter={(value) => {
                const count = typeof value === "number" ? value : Number(value ?? 0);
                return [`${count.toLocaleString("pt-BR")} amostras`, "Total"];
              }}
              contentStyle={{
                borderRadius: "8px",
                borderColor: "#e2e8f0",
                fontSize: "13px",
              }}
            />
            <Bar dataKey="samples" radius={[6, 6, 0, 0]} maxBarSize={68}>
              <LabelList
                dataKey="samples"
                position="top"
                fill="#1e293b"
                fontSize={12}
                fontWeight={600}
                offset={8}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </ChartCard>
  );
};
