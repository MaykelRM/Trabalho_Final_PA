import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import * as S from "./styles";

interface MediaPieChartProps {
  totalImages: number;
  totalVideos: number;
}

export default function MediaPieChart({ totalImages, totalVideos }: MediaPieChartProps) {
  const totalMedia = totalImages + totalVideos;

  const imagesPercent =
    totalMedia > 0 ? ((totalImages / totalMedia) * 100).toFixed(1).replace(".", ",") : "0,0";

  const videosPercent =
    totalMedia > 0 ? ((totalVideos / totalMedia) * 100).toFixed(1).replace(".", ",") : "0,0";

  const data = [
    { name: "Imagens", value: totalImages, fill: "#F5A16C" },
    { name: "Vídeos", value: totalVideos, fill: "#D95843" },
  ];

  return (
    <S.Card>
      <div>
        <S.Title>Tipos de mídia</S.Title>
        <S.Subtitle>Imagens e vídeos no seu acervo.</S.Subtitle>
      </div>

      <S.ChartWrapper>
        {totalMedia > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={92}
                stroke="none"
                isAnimationActive={false}
              />
              <Tooltip
                trigger="hover"
                formatter={(value, name) => {
                  const count = typeof value === "number" ? value : Number(value ?? 0);
                  return [`${count.toLocaleString("pt-BR")} itens`, String(name ?? "")];
                }}
                contentStyle={{
                  borderRadius: "8px",
                  borderColor: "#e2e8f0",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <S.EmptyState>Nenhuma mídia cadastrada ainda.</S.EmptyState>
        )}
      </S.ChartWrapper>

      <S.SummaryGrid>
        <div>
          <S.LegendRow>
            <S.Dot $color="#F5A16C" />
            <span>Imagens</span>
          </S.LegendRow>
          <S.MetricValue>{totalImages.toLocaleString("pt-BR")}</S.MetricValue>
          <S.MetricPercent>{imagesPercent}% do acervo</S.MetricPercent>
        </div>

        <div>
          <S.LegendRow>
            <S.Dot $color="#D95843" />
            <span>Vídeos</span>
          </S.LegendRow>
          <S.MetricValue>{totalVideos.toLocaleString("pt-BR")}</S.MetricValue>
          <S.MetricPercent>{videosPercent}% do acervo</S.MetricPercent>
        </div>
      </S.SummaryGrid>
    </S.Card>
  );
}
