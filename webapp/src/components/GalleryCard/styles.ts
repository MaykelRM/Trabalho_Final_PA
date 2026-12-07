import styled from "styled-components";

export const Card = styled.article`
  background-color: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.15s ease;

  &:hover {
    border-color: color-mix(in srgb, var(--azul-marinho) 28%, var(--borda));
    box-shadow: 0 6px 16px rgba(20, 38, 66, 0.05);
    transform: translateY(-1px);
  }
`;

export const MediaBox = styled.div`
  position: relative;
  width: 100%;
  height: 128px;
  background-color: var(--fundo-input);
  overflow: hidden;

  > img,
  > video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const MediaFallback = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 500;
  color: var(--texto-cinza);
  background-color: var(--fundo-input);

  img {
    display: block;
    flex-shrink: 0;
    width: 40%;
    height: 40%;
  }
`;

export const MediaTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--laranja);

  .media-icons {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;
  }

  img {
    width: 14px;
    height: 14px;
    display: block;
    flex-shrink: 0;
  }

  span:last-child {
    line-height: 16px;
  }
`;

export const Badge = styled.span<{ $tone?: "dark" | "orange" }>`
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  flex-shrink: 0;
  gap: 6px;
  position: ${({ $tone }) => ($tone === "dark" ? "absolute" : "static")};
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  background-color: ${({ $tone }) => ($tone === "dark" ? "rgba(20, 38, 66, 0.85)" : "#FFF0E5")};
  color: ${({ $tone }) => ($tone === "dark" ? "#ffffff" : "var(--laranja)")};
  border: 1px solid ${({ $tone }) => ($tone === "dark" ? "transparent" : "var(--borda)")};

  img {
    display: block;
    flex-shrink: 0;
    filter: ${({ $tone }) => ($tone === "dark" ? "brightness(0) invert(1)" : "none")};
  }
`;

export const Body = styled.div`
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

export const Title = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--azul-marinho);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Description = styled.p`
  margin: 0;
  font-size: 11.5px;
  color: var(--texto-cinza);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 31px;
`;

export const MetaRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  font-size: 11px;
  color: var(--texto-cinza);

  .class-name {
    background-color: var(--fundo-input);
    padding: 2px 16px;
    border-radius: 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const StatsRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 60px;
  padding-top: 8px;
  margin-top: 2px;
`;

export const StatBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;

  strong {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
    color: var(--azul-marinho);
  }

  span {
    font-size: 10.5px;
    color: var(--texto-cinza);
  }
`;

export const FooterAction = styled.button`
  margin-top: auto;
  padding: 14px 0 0;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--azul-marinho);
  border-top: 2px solid var(--borda);
  cursor: pointer;

  &:hover {
    color: var(--laranja);
  }
`;
