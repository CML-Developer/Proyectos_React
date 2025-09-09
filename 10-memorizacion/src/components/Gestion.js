import React, { useCallback, useEffect, useState } from 'react'
import { Empleados } from './Empleados'

export const Gestion = () => {

    const [nombre, setNombre] = useState("");
    const [pagina, setPagina] = useState(1);

    const asignarGestor = e => {
        setNombre(e.target.value);
    }

    useEffect(() => {
      console.log("Vista de gestion actualizada");
    }, [nombre,pagina]);

    const mostrarMensaje = useCallback(() => {
      console.log("Mensaje desde el componente de empleados");
    }, [pagina]);

  return (
    <div>
        <h1>Nombre del gestor: {nombre}</h1>
        <input type='text' onChange={asignarGestor} placeholder='Introduce tu nombre de gestor' />

        <h2>Listado de los empleados</h2>
        <p>Los usuarios gestionados por {nombre} vienen de jsonplaceholder</p>
        <button onClick={() => {setPagina(1)}}>Pagina 1</button>
        <button onClick={() => {setPagina(2)}}>Pagina 2</button>
        <Empleados pagina={pagina} mensaje={mostrarMensaje} />
    </div>
  )
}
