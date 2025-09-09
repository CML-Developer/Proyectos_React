import React from 'react';
import { useMayus } from '../hooks/useMayus';

export const PruebasCustom = () => {
    const { estado, mayusculas, minusculas, concatenar } = useMayus('Hola mundo');

    const handleClickConcatenar = () => {
        concatenar(' Agregado');
    };

    return (
        <div>
            <h1>Probando componentes personalizados</h1>
            <h2>{estado}</h2>
            <br />
            <button onClick={mayusculas}>Mayusculas</button>
            <button onClick={minusculas}>Minusculas</button>
            <button onClick={handleClickConcatenar}>Concatenar</button>
        </div>
    );
};
