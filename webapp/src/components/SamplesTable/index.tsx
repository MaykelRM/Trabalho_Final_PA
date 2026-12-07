import type { DatasetFileItem } from "../../types/sample";
import type { RemovalStatus } from "../../types/classEditor";
import { SelectableTable } from "../SelectedTable";
import * as S from "./styles";

type Props = {
  files: DatasetFileItem[];
  isFetching: boolean;
  selectedIds: string[];
  getStatus: (file: DatasetFileItem) => RemovalStatus;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  onRemove: (id: string) => void;
  onRestore: (id: string) => void;
};

export function SamplesTable({
  files,
  isFetching,
  selectedIds,
  getStatus,
  onToggleRow,
  onToggleAll,
  onRemove,
  onRestore,
}: Props) {
  return (
    <S.Wrapper $busy={isFetching}>
      <SelectableTable
        data={files}
        getRowId={(file) => file.file_id}
        selectedIds={selectedIds}
        onToggleRow={onToggleRow}
        onToggleAll={onToggleAll}
        emptyMessage={isFetching ? "Carregando amostras..." : "Nenhuma amostra encontrada."}
        columns={[
          {
            key: "name",
            header: "ARQUIVO",
            render: (file) => <S.Name $removed={getStatus(file) !== "active"}>{file.file_name}</S.Name>,
          },
          {
            key: "type",
            header: "TIPO",
            render: (file) => (file.file_type === "video" ? "Vídeo" : "Imagem"),
          },
          {
            key: "origin",
            header: "ORIGEM",
            render: (file) =>
              file.is_primary ? "Local" : <S.Reused>{file.primary_dataset_name ?? "Outro dataset"}</S.Reused>,
          },
          {
            key: "action",
            header: "AÇÃO",
            align: "right",
            render: (file) => {
              const status = getStatus(file);
              if (status === "source") return <S.Muted>Vínculo removido</S.Muted>;

              const removed = status === "file";
              return (
                <S.LinkButton
                  type="button"
                  $danger={!removed}
                  onClick={(e) => {
                    e.stopPropagation();
                    (removed ? onRestore : onRemove)(file.file_id);
                  }}
                >
                  {removed ? "Desfazer" : "Remover"}
                </S.LinkButton>
              );
            },
          },
        ]}
      />
    </S.Wrapper>
  );
}
