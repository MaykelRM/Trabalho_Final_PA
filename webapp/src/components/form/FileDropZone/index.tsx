// src/components/form/FileDropzone/index.tsx
import { useState, type ChangeEvent, type DragEvent } from "react";
import uploadIcon from "../../../assets/uploadIcon.svg";
import * as S from "./styles";

type Props = {
  files: File[];
  onChangeFiles: (files: File[]) => void;
  acceptedExtensions: string[];
  title?: string;
  subtitle?: string;
  helperText?: string;
  onInvalidFiles?: () => void;
  onDuplicateFiles?: () => void;
};

export function FileDropzone({
  files,
  onChangeFiles,
  acceptedExtensions,
  title = "Arraste imagens e vídeos aqui",
  subtitle = "ou selecione os arquivos",
  helperText,
  onInvalidFiles,
  onDuplicateFiles,
}: Props) {
  const [arrastando, setArrastando] = useState(false);

  function adicionarArquivos(lista: FileList | null) {
    if (!lista) return;

    const novosArquivos = [...files];
    let teveInvalido = false;
    let teveRepetido = false;

    for (const arquivo of Array.from(lista)) {
      const extensao = arquivo.name.split(".").pop()?.toLowerCase() || "";

      if (!acceptedExtensions.includes(extensao)) {
        teveInvalido = true;
        continue;
      }

      const jaExiste = novosArquivos.some(
        (f) => f.name === arquivo.name && f.size === arquivo.size
      );

      if (jaExiste) {
        teveRepetido = true;
        continue;
      }

      novosArquivos.push(arquivo);
    }

    if (teveInvalido) onInvalidFiles?.();
    if (teveRepetido) onDuplicateFiles?.();
    if (novosArquivos.length !== files.length) {
      onChangeFiles(novosArquivos);
    }
  }

  function aoSoltar(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setArrastando(false);
    adicionarArquivos(e.dataTransfer.files);
  }

  function aoEscolher(e: ChangeEvent<HTMLInputElement>) {
    adicionarArquivos(e.target.files);
    e.target.value = "";
  }

  function removerArquivo(nome: string) {
    onChangeFiles(files.filter((f) => f.name !== nome));
  }

  return (
    <S.Container>
      <S.DropArea
        $isDragging={arrastando}
        onDragOver={(e) => {
          e.preventDefault();
          setArrastando(true);
        }}
        onDragLeave={() => setArrastando(false)}
        onDrop={aoSoltar}
        onClick={() => document.getElementById("input-arquivos")?.click()}
      >
        <input
          id="input-arquivos"
          type="file"
          multiple
          accept={acceptedExtensions.map((ext) => `.${ext}`).join(",")}
          onChange={aoEscolher}
          hidden
        />
        <S.UploadIcon>
          <img src={uploadIcon} alt="Ícone de upload" width={22} height={22} />
        </S.UploadIcon>
        <strong>{title}</strong>
        <span>{subtitle}</span>
        {helperText && <small>{helperText}</small>}
      </S.DropArea>

      {files.length > 0 && (
        <S.FileListSection>
          <span>{files.length} arquivo(s) selecionado(s)</span>
          <ul>
            {files.map((arquivo) => (
              <li key={arquivo.name}>
                <div>
                  <span>📄</span>
                  <span>{arquivo.name}</span>
                </div>
                <button type="button" onClick={() => removerArquivo(arquivo.name)}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        </S.FileListSection>
      )}
    </S.Container>
  );
}
