import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const EjemploComponent = () => {

  const [mostrar, setMostrar] = useState(false);

  const caja = useRef();
  const boton = useRef();

  useLayoutEffect(() => {
    console.log("useLayoutEffect: Componente cargando");
  }, []);

  useEffect(() => {
    console.log("useEffect: Componente cargando");

    if(caja.current == null) return

    const {bottom} = boton.current.getBoundingClientRect();
    caja.current.style.marginLeft = `${bottom + 35}px`;

  }, [mostrar]);

  return (
    <div>
      <h1>Ejemplo useEffect y useLayoutEffect</h1>

      <button ref={boton} onClick={() => setMostrar(prev => !prev)}>Mostrar mensaje</button>

        {
          mostrar && (
            <div id='caja' ref={caja}>
              Hola, mensaje
            </div>
            )
        }
    </div>
  )
}
