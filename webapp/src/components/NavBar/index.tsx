import * as S from "./styles"; // <-- Importa todos os exports como S

export interface NavItem {
    path: string;
    label: string;
}

const navItems: NavItem[] = [
    { path: "/", label: "Início" },
    { path: "/datasets", label: "Datasets" },
    { path: "/cadastrar/dataset", label: "Cadastrar Dataset" },
    { path: "/cadastrar/amostras", label: "Cadastrar amostras" },
];

export default function NavBar() {
    return (
        <S.Nav>
            {navItems.map((item) => (
                <S.Link key={item.path} to={item.path}>
                    {item.label}
                </S.Link>
            ))}
        </S.Nav>
    );
}
