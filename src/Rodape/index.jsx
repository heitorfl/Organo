import './Rodape.css';

const Rodape = () => {
    return (
        <footer>
                <ul>
                    <li>
                        <a href="facebook.com" target="_blank">
                            <img src="/imagens/fb.png" alt=""/>
                        </a>
                    </li>
                    <li>
                        <a href="instagram.com" target="_blank">
                            <img src="/imagens/ig.png" alt=""/>
                        </a>
                    </li>
                    <li>
                        <a href="x.com" target="_blank">
                            <img src="/imagens/tw.png" alt=""/>
                        </a>
                    </li>
                </ul>
                <div>
                    <img src="/imagens/logo.png" alt=""/>
                </div>
                <div>
                    <p>Desenvolvido por Heitor</p>
                </div>
        </footer>
    )
}

export default Rodape;