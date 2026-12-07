import { useState } from "react";
import type { ClassChanges, StagedChanges } from "../types/classEditor";

const EMPTY: ClassChanges = { removedFiles: [], removedSources: [] };

function toggleIds(list: string[], ids: string[], on: boolean): string[] {
  return on ? Array.from(new Set([...list, ...ids])) : list.filter((id) => !ids.includes(id));
}

// Guarda renomeações e remoções na memória até o usuário clicar em salvar
export function useStagedChanges() {
  const [staged, setStaged] = useState<StagedChanges>({});

  function update(className: string, change: (current: ClassChanges) => ClassChanges) {
    setStaged((prev) => ({ ...prev, [className]: change(prev[className] ?? EMPTY) }));
  }

  return {
    staged,
    rename: (className: string, value: string) =>
      update(className, (c) => ({ ...c, newName: value === className ? undefined : value })),
    setFilesRemoved: (className: string, ids: string[], removed: boolean) =>
      update(className, (c) => ({ ...c, removedFiles: toggleIds(c.removedFiles, ids, removed) })),
    setSourceRemoved: (className: string, sourceId: string, removed: boolean) =>
      update(className, (c) => ({
        ...c,
        removedSources: toggleIds(c.removedSources, [sourceId], removed),
      })),
    reset: () => setStaged({}),
  };
}
