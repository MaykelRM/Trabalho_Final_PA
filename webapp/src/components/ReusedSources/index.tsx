import type { ReusedSource } from "../../types/classEditor";
import { describeSource } from "../../utils/classEditor.utils";
import * as S from "./styles";

type Props = {
  sources: ReusedSource[];
  removedIds: string[];
  onChange: (datasetId: string, removed: boolean) => void;
};

export function ReusedSources({ sources, removedIds, onChange }: Props) {
  if (sources.length === 0) {
    return <S.Note>Esta classe não tem amostras reutilizadas de outros datasets.</S.Note>;
  }

  return (
    <>
      {sources.map((source) => {
        const removed = removedIds.includes(source.dataset_id);

        return (
          <S.Item key={source.dataset_id} $removed={removed}>
            <div>
              <strong>{source.dataset_name}</strong>
              <span>{describeSource(source)} · Origem preservada</span>
            </div>
            <S.LinkButton type="button" onClick={() => onChange(source.dataset_id, !removed)}>
              {removed ? "Desfazer" : "Remover vínculo"}
            </S.LinkButton>
          </S.Item>
        );
      })}
      <S.Note>A remoção afeta somente este dataset. Os arquivos de origem não serão excluídos.</S.Note>
    </>
  );
}
