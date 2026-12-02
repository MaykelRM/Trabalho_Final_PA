import styled from "styled-components";
import { Link } from "react-router";

export const Header = styled.header`
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 16px 32px 24px 32px;
    background-color: var(--cor-fundo);
    border-bottom: 2px solid var(--borda);
`

export const LogoLink = styled(Link)`
    display: flex;
    align-items: center;
    justify-self: start;
    gap: 12px;
    text-decoration: none;
    color: inherit;
`;

export const LogoImg = styled.img`
    height: 36px;
    width: auto;
`;

export const Titulo = styled.h1`
    font-size: 1.5rem;
    margin: 0;
    color: var(--azul-marinho);
`;

