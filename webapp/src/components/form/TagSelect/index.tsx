import { useEffect, useRef, useState } from "react";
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
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TagSelect({
  label,
  options,
  selectedIds,
  placeholder = "Selecionar...",
  onAdd,
  onRemove,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedTags = options.filter((opt) => selectedIds.includes(opt.id));
  const availableOptions = options.filter((opt) => !selectedIds.includes(opt.id));

  return (
    <S.Wrapper ref={wrapperRef}>
      <span>{label}</span>

      <S.Box data-open={isOpen} onClick={() => setIsOpen((prev) => !prev)}>
        <S.TagsArea>
          {selectedTags.length === 0 && <S.Placeholder>{placeholder}</S.Placeholder>}

          {selectedTags.map((tag) => (
            <S.Tag key={tag.id} onClick={(e) => e.stopPropagation()}>
              {tag.label}
              <button type="button" onClick={() => onRemove(tag.id)}>
                ×
              </button>
            </S.Tag>
          ))}
        </S.TagsArea>

        <S.Chevron $isOpen={isOpen}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </S.Chevron>
      </S.Box>

      {isOpen && (
        <S.DropdownList>
          {availableOptions.length === 0 ? (
            <li className="empty">Nenhuma opção disponível</li>
          ) : (
            availableOptions.map((opt) => (
              <li
                key={opt.id}
                onClick={() => {
                  onAdd(opt.id);
                  setIsOpen(false);
                }}
              >
                {opt.label}
              </li>
            ))
          )}
        </S.DropdownList>
      )}
    </S.Wrapper>
  );
}
