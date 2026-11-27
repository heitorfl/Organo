import './ListaFlutuante.css';

const ListaFlutuante = (props) => {

    return (
        <div className="lista-flutuante">
            <label>{props.label}</label>
            <select required={props.obrigatorio} value={props.valor} onChange={evento => props.aoAlterado(evento.target.value)}>
                <option value={''} ></option>
                {props.itens.map(item =>{
                    return <option key={item}>{item}</option>
                })}
            </select>
        </div>
    );
}

export default ListaFlutuante;