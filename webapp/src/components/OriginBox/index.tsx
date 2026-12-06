import type { SampleDetailItem } from "../../types/sampleDetail";
import reusedIcon from "../../assets/reusedIcon.svg";
import * as S from "./styles";

type Props = {
  sample: SampleDetailItem;
  datasetName: string;
  datasetOrigin: string | null;
};

export function OriginBox({ sample, datasetName, datasetOrigin }: Props) {
  if (!sample.is_primary) {
    return (
      <S.Origin>
        <strong>
          <img src={reusedIcon} alt="Amostra Reutilizada" /> Reutilizada de{" "}
          {sample.primary_dataset_name ?? "outro dataset"}
        </strong>
        {sample.original_action_label && <p>Classe original: {sample.original_action_label}</p>}
        <p>Identificador e origem preservados.</p>
      </S.Origin>
    );
  }

  return (
    <S.Origin>
      <strong>
        <img src={reusedIcon} alt="Amostra Reutilizada" /> Amostra original do {datasetName}
      </strong>
      {datasetOrigin && <p>{datasetOrigin}</p>}
      <p>Vinculada diretamente a esta coleção.</p>
    </S.Origin>
  );
}
