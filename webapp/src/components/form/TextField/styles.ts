import styled from "styled-components";


export const Label =  styled.label`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 8px;
    color: var(--azul-marinho);
    font-weight: 500;
`

export const Input = styled.input`
    width: 100%;
    box-sizing: border-box;
    padding: 12px 14px;
    border-radius: 7px;
    border: 2px solid var(--borda);
    background-color: var(--fundo-input);
    color: var(--azul-marinho);
    transition: border-color 0.2s, background-color 0.2s;

    &:focus {
        outline: none;
        background-color: var(--fundo-cartao);
        border-color: var(--laranja);
    }
`