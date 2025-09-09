import logo from './logo.svg';
import './App.css';
import MiComponente from './MiComponente';
import { SegundoComponente } from './SegundoComponente';
import { TercerComponente } from './TercerComponente';
import { EventosComponente } from './EventosComponente';

function App() {

  const ficha_medica = {
    altura: "187cm",
    grupo: "H+",
    estado: "Bueno",
    alergias: "Ninguna"
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Bienvenido al Ejercicios Con React
        </p>
        
        {/*Cargar componentes*/}
        <EventosComponente />
        <MiComponente />
        <SegundoComponente />
        <TercerComponente nombre="name" apellidos="react" ficha={ficha_medica} />
      </header>
    </div>
  );
}

export default App;
