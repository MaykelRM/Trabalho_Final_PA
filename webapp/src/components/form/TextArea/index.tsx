import type { ComponentProps } from "react";
import * as S from "./styles"

type Props = ComponentProps<"textarea"> & { label: string };

export function TextArea({ label, required, ...props }: Props) {
  return (
    <S.Label>
      <span>
        {label} {required && "*"}
      </span>
      <S.Textarea required={required} {...props} />
    </S.Label>
  );
}
