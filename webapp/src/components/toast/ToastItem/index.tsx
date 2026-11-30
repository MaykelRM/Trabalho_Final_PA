import { useEffect } from "react";
import type { ToastMessage } from "../../../contexts/ToastContext";
import * as S from "./styles";

type Props = {
  toast: ToastMessage;
  onRemove: (id: number) => void;
};

export function ToastItem({ toast, onRemove }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <S.Item $type={toast.type} role="status">
      <span>{toast.message}</span>
      <button
        type="button"
        aria-label="Fechar aviso"
        onClick={() => onRemove(toast.id)}
      >
        ×
      </button>
    </S.Item>
  );
}
