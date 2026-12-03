import styled from "styled-components";

export const Card = styled.article`
  background-color: var(--fundo-cartao);
  border: 1px solid var(--borda);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition:
    border-color 0.15s ease,
    transform 0.15s ease;

  &:hover {
    border-color: var(--azul-marinho);
    transform: translateY(-1px);
  }
`;

export const MediaBox = styled.div`
  position: relative;
  width: 100%;
  height: 136px;
  background-color: var(--fundo-input);
  overflow: hidden;

  img,
  video {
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
`;

export const MediaTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 500;
  color: var(--laranja);
  background-color: var(--fundo-input);
  border: 1px solid var(--borda);
`;

export const Badge = styled.span<{ $tone?: "dark" | "orange" }>`
  position: ${({ $tone }) => ($tone === "dark" ? "absolute" : "static")};
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  background-color: ${({ $tone }) =>
    $tone === "dark" ? "rgba(20, 38, 66, 0.85)" : "var(--fundo-input)"};
  color: ${({ $tone }) => ($tone === "dark" ? "#ffffff" : "var(--laranja)")};
  border: 1px solid ${({ $tone }) => ($tone === "dark" ? "transparent" : "var(--borda)")};
`;

export const Body = styled.div`
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

export const Title = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--azul-marinho);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Description = styled.p`
  margin: 0;
  font-size: 12px;
  color: var(--texto-cinza);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 34px;
`;

export const MetaRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11px;
  color: var(--texto-cinza);
`;

export const StatsRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 24px;
  padding-top: 8px;
  border-top: 1px solid var(--borda);
`;

export const StatBlock = styled.div`
  display: flex;
  flex-direction: column;

  strong {
    font-size: 15px;
    font-weight: 700;
    color: var(--azul-marinho);
  }

  span {
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const FooterAction = styled.button`
  margin-top: auto;
  padding: 6px 0 0;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-size: 12px;
  font-weight: 500;
  color: var(--azul-marinho);
  cursor: pointer;

  &:hover {
    color: var(--laranja);
  }
`;
