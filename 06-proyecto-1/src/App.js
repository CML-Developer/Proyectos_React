import { BuscadorComponent } from "./components/BuscadorComponent";
import { CrearComponents } from "./components/CrearComponents";
import { ListadoComponent } from "./components/ListadoComponent";
import { useState } from "react";

function App() {

    const [listadoState, setListadoState] = useState([]);

    return (
        <div className="layout">
            <header className="header">
                <div className="logo">
                    <div className="play"></div>
                </div>

                <h1>MisPelis</h1>
            </header>

            <nav className="nav">
                <ul>
                    <li><a href="/#">Inicio</a></li>
                    <li><a href="/#">Peliculas</a></li>
                    <li><a href="/#">Blog</a></li>
                    <li><a href="/#">Contacto</a></li>
                </ul>
            </nav>

            <section id="content" className="content">
                <ListadoComponent listadoState={listadoState} setListadoState={setListadoState} />
            </section>

            <aside className="lateral">
                <BuscadorComponent listadoState={listadoState} setListadoState={setListadoState} />
                <CrearComponents setListadoState={setListadoState} />
            </aside>

            <footer className="footer">
                &copy; Todos los derechos reservados
            </footer>

        </div>
    );
}

export default App;
