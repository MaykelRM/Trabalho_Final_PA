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
  if (props.variant === "dataset") {
    return (
      <S.Card>
        <S.MediaBox>
          {props.coverUrl ? (
            <img src={props.coverUrl} alt={props.title} />
          ) : (
            <S.MediaFallback>{props.mediaLabel}</S.MediaFallback>
          )}
        </S.MediaBox>

        <S.Body>
          <S.Title title={props.title}>{props.title}</S.Title>
          <S.Description>{props.subtitle || "Sem descrição informada."}</S.Description>

          <S.MediaTag>
            <span>{props.hasImages && props.hasVideos ? "▢ ▶" : props.hasVideos ? "▶" : "▢"}</span>
            <span>{props.mediaLabel}</span>
          </S.MediaTag>

          {props.origin && <S.MetaRow>{props.origin}</S.MetaRow>}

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
        ) : (
          <img src={props.mediaUrl} alt={props.title} />
        )}
        <S.Badge $tone="dark">{props.fileType === "video" ? "▶ Vídeo" : "▢ Imagem"}</S.Badge>
      </S.MediaBox>

      <S.Body>
        <S.Title title={props.title}>{props.title}</S.Title>
        <S.MetaRow>
          <span>{props.actionLabelTag}</span>
          {props.reusedFromName && <S.Badge $tone="orange">⇄ {props.reusedFromName}</S.Badge>}
        </S.MetaRow>
      </S.Body>
    </S.Card>
  );
}
