import React, { useContext, useEffect } from 'react'
import { PruebaContext } from '../context/PruebasContext';

export const Login = () => {

  const {usuario, setUsuario} = useContext(PruebaContext);

  useEffect(() => {
    // La primera vez que se ejecuta el componente
    let usuario_local = JSON.parse(localStorage.getItem("usuario"));
    setUsuario(usuario_local);
  }, []);

  useEffect(() => {
    // Cada vez que se actualice el estado usuario se guarda en el LS
    localStorage.setItem("usuario", JSON.stringify(usuario));
  }, [usuario]);

  const guardarDatos = e => {
    e.preventDefault();

    let usuario_identificado = {
      nick: e.target.nick.value,
      nombre: e.target.nombre.value,
      apellido: e.target.apellido.value
    }

    setUsuario(usuario_identificado);
  }

  return (
    <div>
      <h1>Login</h1>
      <p>Pagina de login</p>

      <form className='login' onSubmit={guardarDatos}>

        <input type='text' name='nick' placeholder='NickName' />
        <input type='text' name='nombre' placeholder='Nombre' />
        <input type='text' name='apellido' placeholder='Apellido' />

        <input type='submit' value="Enviar" />
      </form>
    </div>
  )
}
