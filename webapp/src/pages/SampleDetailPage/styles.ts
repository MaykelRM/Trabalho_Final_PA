import styled from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 32px 32px;
`;

export const Message = styled.p`
  padding: 16px;
  font-size: 13px;
  color: var(--texto-cinza);
`;

export const Breadcrumb = styled.nav`
  font-size: 12px;
  color: var(--texto-cinza);

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

export const TitleGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;

  h1 {
    margin: 0;
    font-size: 26px;
    color: var(--azul-marinho);
    overflow-wrap: anywhere;
  }

  p {
    margin: 4px 0 0;
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const BackButton = styled.button`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border: none;
  border-radius: 8px;
  background: var(--fundo-cartao);
  color: var(--azul-marinho);
  cursor: pointer;
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  align-items: start;
  gap: 18px;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Main = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;

  h2 {
    margin: 0;
    font-size: 14px;
    color: var(--azul-marinho);
  }

  span {
    font-size: 11px;
    color: var(--texto-cinza);
  }
`;

export const Thumbs = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
`;

export const Thumb = styled.button<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  padding: 0;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border: 2px solid ${({ $active }) => ($active ? "var(--laranja)" : "transparent")};
  border-radius: 8px;
  background: var(--azul-marinho);
  cursor: pointer;

  > img,
  > video {
    width: 100%;
    height: 70px;
    object-fit: cover;
  }

  span {
    display: block;
    gap: 6px;
    padding: 5px 8px;
    font-size: 10px;
    color: #ffffff;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  span img {
    display: inline-block;
    vertical-align: middle;
    margin-right: 6px;
    width: 10px;
    height: 10px;
    filter: brightness(0) invert(1);
  }
`;
