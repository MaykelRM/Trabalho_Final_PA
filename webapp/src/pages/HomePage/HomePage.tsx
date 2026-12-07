import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { DatasetsOverviewResponse } from "../../types/dataset";
import { getDatasets } from "../../services/datasetService";
import { SamplesBarChart } from "../../components/SamplesBarChart/index";
import MediaPieChart from "../../components/MediaPieChart";
import { Button } from "../../components/form/Button";
import * as S from "./styles";

export default function HomePage() {
  const navigate = useNavigate();

  const [data, setData] = useState<DatasetsOverviewResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getDatasets();
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  if (loading) {
    return <S.FeedbackBox>Carregando visão geral...</S.FeedbackBox>;
  }

  if (error || !data) {
    return (
      <S.FeedbackBox>
        <S.ErrorText>{error || "Não foi possível carregar os dados da visão geral."}</S.ErrorText>
        <Button variant="secondary" type="button" onClick={loadOverview}>
          Tentar novamente
        </Button>
      </S.FeedbackBox>
    );
  }

  return (
    <S.PageWrapper>
      <S.TopBar>
        <div>
          <S.PageTitle>Visão geral</S.PageTitle>
          <S.PageSubtitle>
            Organize imagens e vídeos para o reconhecimento de ações humanas.
          </S.PageSubtitle>
        </div>

        <S.ActionsGroup>
          <Button variant="secondary" type="button" onClick={() => navigate("/cadastrar/dataset")}>
            Cadastrar dataset
          </Button>
          <Button variant="primary" type="button" onClick={() => navigate("/cadastrar/amostras")}>
            Cadastrar amostras
          </Button>
        </S.ActionsGroup>
      </S.TopBar>

      <S.KpiGrid>
        <S.KpiCard>
          <S.KpiLabel>Total de amostras</S.KpiLabel>
          <S.KpiValue>
            {data.total_samples === 0 ? "0" : String(data.total_samples).padStart(2, "0")}
          </S.KpiValue>
        </S.KpiCard>

        <S.KpiCard>
          <S.KpiLabel>Datasets cadastrados</S.KpiLabel>
          <S.KpiValue>
            {data.total_datasets === 0 ? "0" : String(data.total_datasets).padStart(2, "0")}
          </S.KpiValue>
        </S.KpiCard>

        <S.KpiCard>
          <S.KpiLabel>Classes de ações</S.KpiLabel>
          <S.KpiValue>
            {data.total_classes === 0 ? "0" : String(data.total_classes).padStart(2, "0")}
          </S.KpiValue>
        </S.KpiCard>
      </S.KpiGrid>

      <S.ChartsGrid>
        <SamplesBarChart datasets={data.datasets} />
        <MediaPieChart totalImages={data.total_images} totalVideos={data.total_videos} />
      </S.ChartsGrid>
    </S.PageWrapper>
  );
}
