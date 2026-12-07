import { formatNumber } from "../../utils/datasetDetail.utils";
import * as S from "./styles";

export type ClassListItem = {
  name: string;
  label: string;
  total: number;
  changed: boolean;
};

type Props = {
  items: ClassListItem[];
  active: string;
  onSelect: (name: string) => void;
};

export function ClassList({ items, active, onSelect }: Props) {
  return (
    <S.Panel>
      <h2>Classes de ação</h2>
      <p>Selecione uma classe para editar.</p>

      {items.map((item) => (
        <S.Item
          key={item.name}
          type="button"
          $active={item.name === active}
          aria-current={item.name === active}
          onClick={() => onSelect(item.name)}
        >
          <span>
            {item.label}
            {item.changed && <S.Dot title="Alterações pendentes" />}
          </span>
          <span>{formatNumber(item.total)}</span>
        </S.Item>
      ))}
    </S.Panel>
  );
}
