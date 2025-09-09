import './App.css';
import { Gestion } from './components/Gestion';
import { Tareas } from './components/Tareas';

function App() {
  return (
    <div className="App">
      <header className="App-header">

        {/* Ejercicion con hook UseMemo */}
        {/*<Tareas />*/}

        {/* Ejercicio con metodo memo para componentes */}
        <Gestion/>

      </header>
    </div>
  );
}

export default App;
