import React, {useState} from 'react'

export const PrimerEstadoComponente = () => {

    /*
    Problematica 

    let nombre = "NombreComponente";

    const cambiarNombre = e =>{
        nombre = "NuevoNombreComponente";
    }
    */

    const [nombre, setNombre] = useState("Juanito Perez");

    const cambiarNombre = (e, nombreFijo) =>{
        setNombre(nombreFijo);
    }

  return (
    <div>
        <h3>Componente: Primer estado</h3>
        <strong>
            {nombre}
        </strong>

        &nbsp;
        <button onClick={e => cambiarNombre(e, 'Francisco')}>Cambiar nombre por Fran</button>

        &nbsp;
        <input type='text' onChange={e => cambiarNombre(e, e.target.value)} placeholder='Cambia el nombre'/>
    </div>
  )
}

