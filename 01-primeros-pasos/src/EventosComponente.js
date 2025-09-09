import React from 'react'

export const EventosComponente = () => {

    const hasDadoClick = () => {
        alert("Has dado click de un boton");
    }

    const hasDadoClick2 = (e, nombre) => {
        alert("Has dado click de un boton "+nombre);
    }

    function hasDadoDobleClick(e){
        alert("Has dado doble click");
    }

    const hasEntrado = (e, accion) => {
        alert("Has "+accion+" a la caja con el mouse");
    }

    const estasDentro = e => {
        alert("Estas dentro del input, mete tu nombre");
    }

    const estasFuera = e => {
        console.log("Estas fuera del input, mete tu nombre");
    }

  return (
    <div>
        <h1>Eventos en react</h1>
        {/* Evento click */}
        <button onClick={ () => {
            console.log("Evento click");
        }}>Dar click</button>
        <br/>
        <button onClick={hasDadoClick}>Dar click 2</button>
        <br/>
        <button onClick={e => hasDadoClick2(e, "Juanito Perez")}>Dar click 3</button>
        <br/>
        <button onDoubleClick={hasDadoDobleClick}>Dar Doble click</button>

        <br/>
        <br/>
        <div id='caja' onMouseEnter={ e => hasEntrado(e, "entrado") } onMouseLeave={ e => hasEntrado(e, "salido") }>
            {/* Evento onMouseEnter y onMouseLeave */}
            <p>Pasa por encima</p>
        </div>

        <br/>
        <p>
            {/* Evento focus y blur */}
            <input type='text' onFocus={ estasDentro } onBlur={ estasFuera } placeholder='Introduce tu nombre...'/>
        </p>

    </div>
  )
}



