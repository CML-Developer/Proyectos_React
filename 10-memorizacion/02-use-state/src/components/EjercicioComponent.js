import React, {useState} from 'react';
import PropTypes from 'prop-types';

export const EjercicioComponent = ({year}) => {

  const [yearNow, setYearNow] = useState(year);

  const siguiente = e =>{
    setYearNow(yearNow + 1);
  }

  const anterior = e =>{
    setYearNow(yearNow - 1);
  }

  const cambiarYear = e => {
    let dato = parseInt(e.target.value);

    if(Number.isInteger(dato)){
      setYearNow(dato);
    }
    else{
      setYearNow(year);
    }
  }

  return (
    <div>
      <h1>Ejercicios con eventos y useState</h1>

      <strong className='label'>
        {yearNow}
      </strong>

      <p>
        <button onClick={anterior}>Anterior</button>
        &nbsp;
        <button onClick={siguiente}>Siguiente</button>
      </p>

      <p>
        Cambiar año: 
        &nbsp;
        <input onChange={cambiarYear} type='text' placeholder='Cambia el año'/>
      </p>
    </div>
  )
}

EjercicioComponent.propTypes = {
  year: PropTypes.number.isRequired
}

