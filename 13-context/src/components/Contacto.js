import React, { useContext } from 'react'
import { PruebaContext } from '../context/PruebasContext'

export const Contacto = () => {

  const datosDesdeElContexto = useContext(PruebaContext);

  return (
    <div>
      <h1>Contacto</h1>
      <p>Pagina de contacto</p>
      {/*p>Valor compartido: <strong>{JSON.stringify(datosDesdeElContexto)}</strong></p>*/}
    </div>
  )
}
