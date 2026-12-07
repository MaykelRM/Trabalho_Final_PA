import { useEffect, useState } from "react";
import imageIcon from "../../assets/imageIcon.svg";
import videoIcon from "../../assets/videoIcon.svg";
import orangeNoFileIcon from "../../assets/orangeNoFileIcon.svg";
import grayNoFileIcon from "../../assets/grayNoFileIcon.svg";
import reusedIcon from "../../assets/reusedIcon.svg";
import * as S from "./styles";

export type GalleryCardProps =
  | {
      variant: "dataset";
      title: string;
      subtitle: string | null;
      mediaLabel: string;
      hasImages?: boolean;
      hasVideos?: boolean;
      origin?: string | null;
      coverUrl?: string;
      coverType?: "image" | "video" | string;
      totalSamples: number;
      totalClasses: number;
      actionLabel?: string;
      onClick?: () => void;
    }
  | {
      variant: "sample";
      title: string;
      actionLabelTag: string;
      fileType: "image" | "video" | string;
      mediaUrl: string;
      reusedFromName?: string | null;
      onClick?: () => void;
    };

export default function GalleryCard(props: GalleryCardProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [props.variant === "dataset" ? props.coverUrl : props.mediaUrl]);

  if (props.variant === "dataset") {
    return (
      <S.Card>
        <S.MediaBox>
          {!props.coverUrl || imgError ? (
            <S.MediaFallback>
              <img src={grayNoFileIcon} alt={props.mediaLabel} />
            </S.MediaFallback>
          ) : props.coverType === "video" ? (
            <video
              src={`${props.coverUrl}#t=0.001`}
              preload="metadata"
              muted
              playsInline
              aria-label={props.title}
              onError={() => setImgError(true)}
            />
          ) : (
            <img src={props.coverUrl} alt={props.title} onError={() => setImgError(true)} />
          )}
        </S.MediaBox>

        <S.Body>
          <S.Title title={props.title}>{props.title}</S.Title>
          <S.Description>{props.subtitle || "Sem descrição informada."}</S.Description>

          <S.MediaTag>
            <span className="media-icons">
              {props.hasImages && props.hasVideos ? (
                <>
                  <img src={imageIcon} alt="" aria-hidden="true" />
                  <img src={videoIcon} alt="" aria-hidden="true" />
                </>
              ) : props.hasVideos ? (
                <img src={videoIcon} alt="" aria-hidden="true" />
              ) : props.hasImages ? (
                <img src={imageIcon} alt="" aria-hidden="true" />
              ) : (
                <img src={orangeNoFileIcon} alt="" aria-hidden="true" />
              )}
            </span>
            <span>{props.mediaLabel}</span>
          </S.MediaTag>

          <S.StatsRow>
            <S.StatBlock>
              <strong>{props.totalSamples.toLocaleString("pt-BR")}</strong>
              <span>amostras</span>
            </S.StatBlock>

            <S.StatBlock>
              <strong>{props.totalClasses.toLocaleString("pt-BR")}</strong>
              <span>classes</span>
            </S.StatBlock>
          </S.StatsRow>

          <S.FooterAction type="button" onClick={props.onClick}>
            <span>{props.actionLabel ?? "Explorar dataset"}</span>
            <span aria-hidden="true">→</span>
          </S.FooterAction>
        </S.Body>
      </S.Card>
    );
  }

  return (
    <S.Card onClick={props.onClick} style={{ cursor: props.onClick ? "pointer" : "default" }}>
      <S.MediaBox>
        {props.fileType === "video" ? (
          <video src={props.mediaUrl} preload="metadata" muted />
        ) : !imgError ? (
          <img src={props.mediaUrl} alt={props.title} onError={() => setImgError(true)} />
        ) : (
          <S.MediaFallback>{props.title}</S.MediaFallback>
        )}
        <S.Badge $tone="dark">
          {props.fileType === "video" ? (
            <>
              <img src={videoIcon} alt="" aria-hidden="true" />
              <span>Vídeo</span>
            </>
          ) : (
            <>
              <img src={imageIcon} alt="" aria-hidden="true" />
              <span>Imagem</span>
            </>
          )}
        </S.Badge>
      </S.MediaBox>

      <S.Body>
        <S.Title title={props.title}>{props.title}</S.Title>
        <S.MetaRow>
          <span className="class-name" title={props.actionLabelTag}>
            {props.actionLabelTag}
          </span>
          {props.reusedFromName && (
            <S.Badge $tone="orange" title={`Reutilizado de: ${props.reusedFromName}`}>
              <img src={reusedIcon} alt="Amostra Reutilizada" /> {props.reusedFromName}
            </S.Badge>
          )}
        </S.MetaRow>
      </S.Body>
    </S.Card>
  );
}
