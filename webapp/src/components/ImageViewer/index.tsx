import { useState } from "react";
import * as M from "../MediaStage/styles";
import * as S from "./styles";

const STEP = 25;
const MIN = 50;
const MAX = 300;

export function ImageViewer({ src, alt }: { src: string; alt: string }) {
  const [zoom, setZoom] = useState(100);

  function changeZoom(delta: number) {
    setZoom((z) => Math.min(MAX, Math.max(MIN, z + delta)));
  }

  return (
    <M.Viewer>
      <M.Stage>
        <S.ZoomArea>
          <img src={src} alt={alt} style={{ width: `${zoom}%`, height: `${zoom}%` }} />
        </S.ZoomArea>

        <S.ZoomBar>
          <button type="button" aria-label="Diminuir zoom" onClick={() => changeZoom(-STEP)}>
            −
          </button>
          <button type="button" onClick={() => setZoom(100)}>
            Ajustar à tela
          </button>
          <button type="button" aria-label="Aumentar zoom" onClick={() => changeZoom(STEP)}>
            +
          </button>
          <span>{zoom}%</span>
        </S.ZoomBar>
      </M.Stage>
    </M.Viewer>
  );
}
