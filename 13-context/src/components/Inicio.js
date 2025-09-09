import React, { useContext } from 'react'
import { PruebaContext } from '../context/PruebasContext'

export const Inicio = () => {

  const {usuario, setUsuario} = useContext(PruebaContext);

  return (
    <div>
      <h1>Inicio</h1>
      <p>Pagina de incio</p>
      <p>Nombre: {usuario.nombre} {usuario.apellido}</p>
      {/*<p>Valor compartido: <strong>{compartida.titulo}</strong></p>*/}
    </div>
  )
}
