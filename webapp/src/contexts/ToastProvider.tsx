import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { ToastContext, type ToastMessage, type ToastType } from "./ToastContext";
import { ToastItem } from "../components/toast/ToastItem";
import * as S from "../components/toast/ToastContainer/styles";

type Props = {
  children: ReactNode;
};

const MAX_TOASTS = 4; // Limite máximo de toasts simultâneos na tela

export function ToastProvider({ children }: Props) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const nextId = useRef(1);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback((type: ToastType, message: string) => {
    setToasts((prev) => {
      // Impede duplicar um toast com a mesma mensagem e tipo que já está na tela
      const alreadyExists = prev.some(
        (item) => item.type === type && item.message === message
      );
      if (alreadyExists) return prev;

      const id = nextId.current++;
      const updated = [...prev, { id, type, message }];

      // Mantém no máximo MAX_TOASTS na tela (remove o mais antigo se passar)
      return updated.slice(-MAX_TOASTS);
    });
  }, []);

  const success = useCallback(
    (message: string) => addToast("success", message),
    [addToast]
  );

  const error = useCallback(
    (message: string) => addToast("error", message),
    [addToast]
  );

  const info = useCallback(
    (message: string) => addToast("info", message),
    [addToast]
  );

  // 3. Estabiliza o objeto do contexto para nunca disparar useEffects em loop
  const value = useMemo(
    () => ({ success, error, info }),
    [success, error, info]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <S.Container>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </S.Container>
    </ToastContext.Provider>
  );
}
