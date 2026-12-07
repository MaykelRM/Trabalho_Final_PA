import { useRef, useState } from "react";
import soundOn from "../../assets/soundOn.svg";
import soundOff from "../../assets/soundOff.svg";
import * as M from "../MediaStage/styles";
import * as S from "./styles";

const SPEEDS = [1, 1.5, 2, 0.5];

function formatTime(seconds: number): string {
  const total = Math.floor(seconds || 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

export function VideoPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setIsPlaying(false));
    else video.pause();
  }

  function seek(value: number) {
    if (videoRef.current) videoRef.current.currentTime = value;
    setTime(value);
  }

  function changeSpeed() {
    const next = (speedIndex + 1) % SPEEDS.length;
    if (videoRef.current) videoRef.current.playbackRate = SPEEDS[next];
    setSpeedIndex(next);
  }

  return (
    <M.Viewer>
      <M.Stage>
        <video
          ref={videoRef}
          src={`${src}#t=0.001`}
          preload="metadata"
          playsInline
          muted={muted}
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        />
        {!isPlaying && (
          <S.BigPlay type="button" aria-label="Reproduzir" onClick={togglePlay}>
            ▷
          </S.BigPlay>
        )}
      </M.Stage>

      <S.Controls>
        <button type="button" aria-label={isPlaying ? "Pausar" : "Reproduzir"} onClick={togglePlay}>
          {isPlaying ? "❚❚" : "▷"}
        </button>
        <span>
          {formatTime(time)} / {formatTime(duration)}
        </span>
        <input
          type="range"
          aria-label="Posição do vídeo"
          min={0}
          max={duration || 0}
          step={0.01}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
        />
        <button type="button" onClick={() => setMuted((m) => !m)}>
          {muted ? <img src={soundOff} alt="Sound Off" /> : <img src={soundOn} alt="Sound On" />}
        </button>
        <button type="button" aria-label="Velocidade" onClick={changeSpeed}>
          {SPEEDS[speedIndex]}×
        </button>
        <button
          type="button"
          aria-label="Tela cheia"
          onClick={() => void videoRef.current?.requestFullscreen()}
        >
          ⛶
        </button>
      </S.Controls>
    </M.Viewer>
  );
}
