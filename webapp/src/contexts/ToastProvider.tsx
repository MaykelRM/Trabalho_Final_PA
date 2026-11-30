import { useCallback, useRef, useState, type ReactNode } from "react";
import { ToastContext, type ToastMessage, type ToastType } from "./ToastContext";
import { ToastItem } from "../components/toast/ToastItem";
import * as S from "../components/toast/ToastContainer/styles";

type Props = {
  children: ReactNode;
};

export function ToastProvider({ children }: Props) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const nextId = useRef(1);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev, { id, type, message }]);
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

  return (
    <ToastContext.Provider value={{ success, error, info }}>
      {children}
      <S.Container>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </S.Container>
    </ToastContext.Provider>
  );
}
