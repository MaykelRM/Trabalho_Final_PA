import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const Viewer = styled.div`
  overflow: hidden;
  border-radius: 10px;
`;

export const Stage = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  background: color-mix(in srgb, var(--azul-marinho) 85%, transparent);

  video,
  img {
    animation: ${fadeIn} 220ms ease;
  }

  video {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  @media (prefers-reduced-motion: reduce) {
    video,
    img {
      animation: none;
    }
  }
`;
