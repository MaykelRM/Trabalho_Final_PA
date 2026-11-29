// styles.ts
import styled from "styled-components";
import { NavLink } from "react-router";

export const Nav = styled.nav`
  display: flex;
  gap: 80px;
`;

export const Link = styled(NavLink)`
  position: relative;
  display: inline-block;
  text-decoration: none;
  color: inherit;
  padding-bottom: 4px;
  font-weight: 500;
  transition: color 0.3s ease; /* Anima a cor do texto suavemente, se quiser */

  /*Cria a linha invisível (largura 0) desde o início */
  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0; /* Começa zerada */
    height: 2px;
    background-color: var(--laranja);
    transition: width 0.3s ease; /* Diz para animar a largura em 0.3 segundos */
  }
  
  &.active{
    color: var(--azul-marinho);
  }

  /* Quando o link fica ativo, a largura cresce suavemente até 100% */
  &.active::after {
    width: 100%;
  }

  /* Cresce um pouco ao passar o mouse */
  &:hover{
    color: var(--laranja);
  }
`;
