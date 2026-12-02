import NavBar from "../NavBar";
import acervoLogo from "../../assets/acervo-logo.svg";
import * as S from "./styles";

export default function Header() {
    return (
        <S.Header>

            <S.LogoLink to="/">
                <S.LogoImg src={acervoLogo} alt="Marca Acervo" />
                <S.Titulo>acervo</S.Titulo>
            </S.LogoLink>

            <NavBar />

        </S.Header>
    )
}