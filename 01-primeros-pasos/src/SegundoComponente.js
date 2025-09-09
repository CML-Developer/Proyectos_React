import React from "react";

export const SegundoComponente = () =>{

    const libros = ["Harry Potter", "Juego de tronos", "Clean Code"];
    //const libros = [];

    return (
        <div className="segundo-componente">
            <hr/>
            <h1>Listado de libros</h1>
            {libros.length >= 1 ? (
                /* Lo anterior es igual a if, si se cumple la condicion, hacer lo siguiente*/
                <ul>
                {
                    libros.map((libro, indice) => {
                        return <li key={indice}>{libro}</li>;
                    })
                }
                </ul>
                )
                :(
                /* : = else, si nose se cumple la condicion, hacer lo siguiente*/
                <p>No hay libros</p>
                )
            }
        </div>
    );
}


