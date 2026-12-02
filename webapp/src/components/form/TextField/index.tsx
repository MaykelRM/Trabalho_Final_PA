import { type ComponentProps } from "react";
import * as S from "./styles";

type TextFieldProps = ComponentProps<"input"> & { label: string };

export function TextField({label, required, ...props}: TextFieldProps){
    return (
        <S.Label>
            <span>
                {label} {required && "*"}
            </span>
            <S.Input required={required} {...props} />
        </S.Label>
    );
}