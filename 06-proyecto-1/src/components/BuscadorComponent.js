import React, { useEffect, useState } from 'react'

export const BuscadorComponent = ({listadoState, setListadoState}) => {

    const [busqueda, setBusqueda] = useState('');
    const [noEncontrado, setNoEncontrado] = useState(false);

    useEffect(() => {
        buscarPeli()
    }, [busqueda]);

    const buscarPeli = () =>{
        //Filtrar para buscar coincidencias
        let pelis_encontradas = listadoState.filter(peli => {
            return peli.titulo.toLowerCase().includes(busqueda.toLowerCase());
        });

        // Comprobar si hay un resultado
        if(busqueda.length <= 0 || pelis_encontradas <= 0){
            pelis_encontradas = JSON.parse(localStorage.getItem('pelis'));
            setNoEncontrado(true);
        }
        else{
            setNoEncontrado(false);
        }

        // Actualizar el listado principal con lo que se logro filtrar
        setListadoState(pelis_encontradas);

    }

    return (
        <>
            <div className="search">
                <h3 className="title">Buscador: {busqueda}</h3>

                {(noEncontrado == true && busqueda.length > 1) && (
                    <span className='no-encontrado'>No se ha encontrado ninguna coincidencia</span>
                )}

                <form>
                    <input type="text" 
                            id="search_field" 
                            name='busqueda'
                            autoComplete='off'
                            onChange={(e) => setBusqueda(e.target.value)}
                    />
                    <button id="search">Buscar</button>
                </form>
            </div>
        </>
    )
}
