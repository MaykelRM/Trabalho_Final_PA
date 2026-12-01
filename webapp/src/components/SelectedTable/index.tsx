import type { ReactNode } from "react";
import * as S from "./styles";

export type ColumnDef<T> = {
  key: string;
  header: string;
  align?: "left" | "right";
  render: (item: T) => ReactNode;
};

type Props<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  selectedIds: string[];
  getRowId: (item: T) => string;
  onToggleRow: (id: string) => void;
  onToggleAll?: () => void;
  emptyMessage?: string;
};

export function SelectableTable<T>({
  data,
  columns,
  selectedIds,
  getRowId,
  onToggleRow,
  onToggleAll,
  emptyMessage = "Nenhum registro encontrado.",
}: Props<T>) {
  if (data.length === 0) {
    return <S.EmptyState>{emptyMessage}</S.EmptyState>;
  }

  const allSelected =
    data.length > 0 && data.every((row) => selectedIds.includes(getRowId(row)));

  return (
    <S.TableWrapper>
      <S.Table>
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={col.key} style={{ textAlign: col.align ?? "left" }}>
                {index === 0 && onToggleAll ? (
                  <S.FirstCell>
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={onToggleAll}
                    />
                    <span>{col.header}</span>
                  </S.FirstCell>
                ) : (
                  col.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const rowId = getRowId(row);
            const isChecked = selectedIds.includes(rowId);

            return (
              <tr
                key={rowId}
                onClick={() => onToggleRow(rowId)}
                data-selected={isChecked}
              >
                {columns.map((col, colIndex) => (
                  <td key={col.key} style={{ textAlign: col.align ?? "left" }}>
                    {colIndex === 0 ? (
                      <S.FirstCell>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                        />
                        {col.render(row)}
                      </S.FirstCell>
                    ) : (
                      col.render(row)
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </S.Table>
    </S.TableWrapper>
  );
}
