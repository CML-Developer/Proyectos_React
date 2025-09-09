import logo from './logo.svg';
import './App.css';
import { PrimerEstadoComponente } from './components/PrimerEstadoComponente';
import { EjercicioComponent } from './components/EjercicioComponent';

function App() {

  const fecha =  new Date();
  const yearActual = fecha.getFullYear();

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />

        <h1>El estado en React - Hook UseState</h1>

        <PrimerEstadoComponente />
        <EjercicioComponent year = {yearActual} />
      </header>
    </div>
  );
}

export default App;
