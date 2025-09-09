import { useState } from 'react';
import './App.css';
import { PruebaContext } from './context/PruebasContext';
import { AppRouter } from './routing/AppRouter';

function App() {

  const [usuario, setUsuario] = useState({});

  const curso = {
    id: 1,
    titulo: "Ejercicios Con React",
    contenido: "Muchas horas de contenido"
  };

  return (
    <div className="App">
      <header className="App-header">
        <PruebaContext.Provider value={{usuario, setUsuario}}>
          <AppRouter />
        </PruebaContext.Provider>
      </header>
    </div>
  );
}

export default App;
