import type { ComponentProps } from "react";
import * as S from "./styles";

type Props = ComponentProps<"button"> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", type = "button", ...props }: Props) {
  return <S.Button $variant={variant} type={type} {...props} />;
}
