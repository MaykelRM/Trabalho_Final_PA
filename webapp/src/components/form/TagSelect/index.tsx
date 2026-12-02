import * as S from "./styles";

export type TagOption = {
  id: string;
  label: string;
};

type Props = {
  label: string;
  options: TagOption[];
  selectedIds: string[];
  placeholder?: string;
  addMoreLabel?: string;
  disabled?: boolean;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TagSelect({
  label,
  options,
  selectedIds,
  placeholder = "Selecionar...",
  addMoreLabel = "+ Adicionar",
  disabled = false,
  onAdd,
  onRemove,
}: Props) {
  const unselectedOptions = options.filter((opt) => !selectedIds.includes(opt.id));
  const selectedOptions = options.filter((opt) => selectedIds.includes(opt.id));

  return (
    <S.Label>
      <span>{label}</span>
      <S.Box>
        {selectedOptions.map((item) => (
          <S.Tag key={item.id}>
            {item.label}
            {!disabled && (
              <button
                type="button"
                aria-label={`Remover ${item.label}`}
                onClick={() => onRemove(item.id)}
              >
                ×
              </button>
            )}
          </S.Tag>
        ))}

        <select
          value=""
          disabled={disabled || unselectedOptions.length === 0}
          onChange={(e) => {
            if (e.target.value) onAdd(e.target.value);
          }}
        >
          <option value="">
            {selectedOptions.length === 0 ? placeholder : addMoreLabel}
          </option>
          {unselectedOptions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </S.Box>
    </S.Label>
  );
}
