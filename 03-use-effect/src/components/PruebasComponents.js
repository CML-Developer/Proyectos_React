import React, { useEffect, useState } from 'react'
import { AvisoComponents } from './AvisoComponents';

export const PruebasComponents = () => {

    const [usuario, setUsuario] = useState('Juanito Perez');
    const [fecha, setFecha] = useState('01-01-1998');
    const [contador, setContador] = useState(0);

    const moodUsuario = e => {
        setUsuario(e.target.value);

        console.log('Ha habido un cambio en usuario');
    }

    const cambiarFecha = e => {
      setFecha(new Date().toDateString());
    }

    // Solo se ejecuta una vez , solo al cargar el componente
    useEffect(() => {
        console.log('Has cargado el componente PruebasComponents !!');
    }, []);

    // Se ejecuta solo si cambio de usuario o la fecha
    useEffect(() => {
      setContador(contador + 1);
      console.log('Has modificado el ususario !!' + contador);
  }, [fecha, usuario]);

  return (
    <div>
        <h1>El efecto - Hook useEffect</h1>

        <strong className={ contador >= 10 ? 'label label-blue' : 'label'}>{usuario}</strong>
        <br/>
        <strong>{fecha}</strong>
        <br/>

        &nbsp;
        <input type='text' onChange={ moodUsuario } placeholder='Cambia el nombre' />
        &nbsp;
        <button onClick={ cambiarFecha }>Cambiar fecha</button>

        { usuario == 'Juan' && <AvisoComponents/> }
    </div>
  )
}
