import type { ComponentProps } from "react";
import * as S from "./styles";

type Props = ComponentProps<"select"> & {
  label: string;
  options: { value: string; label: string }[];
};

export function SelectField({ label, options, required, ...props }: Props) {
  return (
    <S.Label>
      <span>
        {label} {required && "*"}
      </span>
      <S.Select required={required} {...props}>
        <option value="">Selecione...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </S.Select>
    </S.Label>
  );
}
