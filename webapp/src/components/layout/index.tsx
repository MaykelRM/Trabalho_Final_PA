import { Outlet } from "react-router";
import Header from "../Header";
import Footer from "../Footer";
import * as S from "./styles";

export default function Layout() {
    return (
        <S.Container>
            <Header />
            <S.Main>
                <Outlet />
            </S.Main>
            <Footer />
        </S.Container>
    );
}