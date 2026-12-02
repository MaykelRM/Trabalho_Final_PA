import { useEffect, useRef, useState } from "react";
import * as S from "./styles";

type Option = {
  value: string;
  label: string;
};

type Props = {
  label: string;
  options: Option[];
  value: string;
  placeholder?: string;
  required?: boolean;
  onChange: (e: { target: { value: string } }) => void;
};

export function SelectField({
  label,
  options,
  value,
  placeholder = "Selecione...",
  required,
  onChange,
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

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <S.Wrapper ref={wrapperRef}>
      <S.Label>
        {label} {required && <span>*</span>}
      </S.Label>

      <S.Trigger
        type="button"
        $isOpen={isOpen}
        $hasValue={Boolean(selectedOption)}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <S.Chevron $isOpen={isOpen}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </S.Chevron>
      </S.Trigger>

      {isOpen && (
        <S.DropdownList>
          {options.map((opt) => (
            <li
              key={opt.value}
              data-selected={opt.value === value}
              onClick={() => {
                onChange({ target: { value: opt.value } });
                setIsOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </S.DropdownList>
      )}
    </S.Wrapper>
  );
}
