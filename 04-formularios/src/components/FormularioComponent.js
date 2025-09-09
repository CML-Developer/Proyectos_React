import React, { useState } from 'react'

export const FormularioComponent = () => {

    const [usuario, setUsuario] = useState({});

    const conseguirDatosFormulario = e => {
        e.preventDefault();

        let datos = e.target;
        let usuarios = {
            nombre: datos.nombre.value,
            apellidos: datos.apellidos.value,
            genero: datos.genero.value,
            biografia: datos.biografia.value,
            enviar: datos.enviar.value
        };

        setUsuario(usuarios);

    }

    const cambiarDatos = e =>{
        let name_del_input = e.target.name;
        let usuario_para_modificar = usuario;

        setUsuario(estadoPrevio => {
            return {
                ...estadoPrevio,
                [name_del_input]: e.target.value
            }
        });
    }

  return (
    <div>
        <h1>Formularios con React</h1>
        {usuario.enviar &&
            (
                <div className='info_usuario label'>
                    {usuario.nombre} {usuario.apellidos} es un {usuario.genero} 
                    y su biografia es esta: <p>{usuario.biografia}</p>
                </div>
            )
        }
        <form onSubmit={conseguirDatosFormulario}>
            <input type='text' name='nombre' onChange={cambiarDatos} placeholder='Nombre' />
            <input type='text' name='apellidos' onChange={cambiarDatos} placeholder='Apellidos' />

            <select name='genero' onChange={cambiarDatos}>
                <option value="hombre">Hombre</option>
                <option value="mujer">Mujer</option>
            </select>

            <textarea name='biografia' onChange={cambiarDatos} placeholder='Biografia'></textarea>
            <input type='submit' name='enviar' value="Enviar" />
        </form>
    </div>
  )
}
