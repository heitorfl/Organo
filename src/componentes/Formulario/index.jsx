import CampoTexto from "../CampoTexto";
import ListaFlutuante from "../ListaFlutuante";
import "./Formulario.css";
import Botao from "../Botao";

const Formulario = () => {

    const times = [
        'Programação',
        'Front-end',
        'Data Science',
        'Devops',
        'UX e Design',
        'Mobile',
        'Inovação e Gestão'
    ]

    const aoSalvar = (evento) => {
        evento.preventDefault();
    }

    return (
        <section className="formulario">
            <form onSubmit={aoSalvar}>
                <h2>Preencha os dados para criar o card do Colaborador</h2>
                <CampoTexto obrigatorio={true} label="Nome" placeholder="Digite seu nome"/>
                <CampoTexto obrigatorio={true} label="Cargo" placeholder="Digite seu cargo"/>
                <CampoTexto label="Imagem" placeholder="Adicione sua imagem"/>
                <ListaFlutuante obrigatorio={true} itens={times} label="Times"/>
                <Botao>
                    Criar Card
                </Botao>
                </form>
        </section>
);
}

export default Formulario;