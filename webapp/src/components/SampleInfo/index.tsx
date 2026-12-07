import type { DatasetDetail } from "../../types/dataset";
import type { SampleDetailItem } from "../../types/sampleDetail";
import { OriginBox } from "../OriginBox";
import deleteIcon from "../../assets/deleteIcon.svg";
import downloadIcon from "../../assets/downloadIcon.svg";
import * as S from "./styles";

type Props = {
  dataset: DatasetDetail;
  sample: SampleDetailItem;
  isBusy: boolean;
  onDelete: () => void;
  onDownload: () => void;
};

export function SampleInfo({ dataset, sample, isBusy, onDelete, onDownload }: Props) {
  const typeName = sample.file_type === "video" ? "Vídeo" : "Imagem";

  return (
    <S.Panel>
      <section>
        <h2>Informações da amostra</h2>
        <small>ID: {sample.file_id}</small>
      </section>

      <section>
        <h3>Classe de ação</h3>
        <S.ClassTag>{sample.action_label}</S.ClassTag>
      </section>

      <section>
        <h3>Detalhes do arquivo</h3>
        <dl>
          <dt>Tipo</dt>
          <dd>
            {typeName} · {sample.file_format.toUpperCase()}
          </dd>
          <dt>Resolução</dt>
          <dd>{sample.file_resolution?.replace("x", " × ") ?? "Desconhecida"}</dd>
        </dl>
      </section>

      <section>
        <h3>Origem e reutilização</h3>
        <OriginBox sample={sample} datasetName={dataset.name} datasetOrigin={dataset.origin} />
      </section>

      <S.DeleteButton onClick={onDelete} disabled={isBusy}>
        Deletar arquivo{" "}
        <span aria-hidden="true">
          <img src={deleteIcon} alt="Deletar arquivo" />
        </span>
      </S.DeleteButton>
      <S.ActionButton onClick={onDownload} disabled={isBusy}>
        Baixar arquivo{" "}
        <span aria-hidden="true">
          <img src={downloadIcon} alt="Baixar arquivo" />
        </span>
      </S.ActionButton>
    </S.Panel>
  );
}
