import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import imageIcon from "../../assets/imageIcon.svg";
import videoIcon from "../../assets/videoIcon.svg";
import { Button } from "../../components/form/Button";
import { useSampleDetail } from "../../hooks/useSampleDetail";
import { useToast } from "../../hooks/useToast";
import { downloadSample, removeSample } from "../../services/sampleDetailService";
import { buildMediaUrl } from "../../services/sampleService";
import { ImageViewer } from "../../components/ImageViewer";
import { SampleInfo } from "../../components/SampleInfo";
import { VideoPlayer } from "../../components/VideoPlayer";
import leftArrowIcon from "../../assets/leftArrowIcon.svg";
import * as S from "./styles";

export default function SampleDetailPage() {
  const { datasetId, fileId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { dataset, detail, error, isLoading, isChanging, reload } = useSampleDetail(
    datasetId,
    fileId
  );
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error, toast]);

  if (isLoading) return <S.Message>Carregando amostra...</S.Message>;
  if (!dataset || !detail) return <S.Message>{error ?? "Amostra não encontrada."}</S.Message>;

  const { sample, position, total, previous_id, next_id, neighbors } = detail;
  const mediaUrl = buildMediaUrl(sample.file_path);
  const datasetPath = `/datasets/${dataset.id}`;
  const samplePath = (id: string) => `${datasetPath}/amostras/${id}`;

  // Executa uma ação, avisa pelo toast e informa se deu certo
  async function run(
    action: () => Promise<void>,
    feedback: string,
    variant: "success" | "info" = "success"
  ): Promise<boolean> {
    try {
      setIsBusy(true);
      await action();
      toast[variant](feedback);
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro inesperado.");
      return false;
    } finally {
      setIsBusy(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Remover "${sample.file_name}" deste dataset?`)) return;

    const ok = await run(() => removeSample(dataset!.id, sample.file_id), "Arquivo removido.");
    if (!ok) return;

    const target = next_id ?? previous_id;
    navigate(target ? samplePath(target) : datasetPath, { replace: true });
    reload(); // a lista em memória ainda contém o arquivo removido
  }

  return (
    <S.Page>
      <S.Breadcrumb>
        <Link to="/datasets">Datasets</Link> / <Link to={datasetPath}>{dataset.name}</Link> /{" "}
        <span>{sample.action_label}</span> / <span>{sample.file_name}</span>
      </S.Breadcrumb>

      <S.Header>
        <S.TitleGroup>
          <S.BackButton type="button" aria-label="Voltar" onClick={() => navigate(datasetPath)}>
            <img src={leftArrowIcon} alt="Voltar" />
          </S.BackButton>
          <div>
            <h1>{sample.file_name}</h1>
            <p>
              Amostra {position.toLocaleString("pt-BR")} de {total.toLocaleString("pt-BR")}
            </p>
          </div>
        </S.TitleGroup>

        <S.Row>
          <Button
            variant="secondary"
            disabled={!previous_id || isBusy}
            onClick={() => previous_id && navigate(samplePath(previous_id))}
          >
            Amostra anterior
          </Button>
          <Button
            variant="secondary"
            disabled={!next_id || isBusy}
            onClick={() => next_id && navigate(samplePath(next_id))}
          >
            Próxima amostra
          </Button>
        </S.Row>
      </S.Header>

      <S.Content aria-busy={isChanging}>
        <S.Main>
          {/* a key reinicia zoom e player quando a amostra muda */}
          {sample.file_type === "video" ? (
            <VideoPlayer key={sample.file_id} src={mediaUrl} />
          ) : (
            <ImageViewer key={sample.file_id} src={mediaUrl} alt={sample.file_name} />
          )}

          <S.SectionHeader>
            <h2>Continue explorando</h2>
            <span>Imagens e vídeos da coleção</span>
          </S.SectionHeader>

          <S.Thumbs>
            {neighbors.map((item) => {
              const isVideo = item.file_type === "video";
              const url = buildMediaUrl(item.file_path);

              return (
                <S.Thumb
                  key={item.file_id}
                  type="button"
                  $active={item.file_id === sample.file_id}
                  aria-current={item.file_id === sample.file_id}
                  onClick={() => navigate(samplePath(item.file_id))}
                >
                  {isVideo ? (
                    <video src={`${url}#t=0.001`} preload="metadata" muted playsInline />
                  ) : (
                    <img src={url} alt="" />
                  )}
                  <span>
                    <img src={isVideo ? videoIcon : imageIcon} alt="" />
                    {item.file_name}
                  </span>
                </S.Thumb>
              );
            })}
          </S.Thumbs>
        </S.Main>

        <SampleInfo
          key={sample.file_id}
          dataset={dataset}
          sample={sample}
          isBusy={isBusy || isChanging}
          onDelete={() => void handleDelete()}
          onDownload={() => void run(() => downloadSample(sample), "Download iniciado.", "info")}
        />
      </S.Content>
    </S.Page>
  );
}
