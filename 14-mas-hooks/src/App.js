import './App.css';
import { MiComponente } from './components/MiComponente';
import { MiFormulario } from './components/MiFormulario';
import { MiUsuario } from './components/MiUsuario';
import { PruebasCustom } from './components/PruebasCustom';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Mas Hooks</h1>
        {/*<MiComponente />*/}
        {/*<PruebasCustom />*/}
        {/*<MiFormulario />*/}
        <MiUsuario />
      </header>
    </div>
  );
}

export default App;
