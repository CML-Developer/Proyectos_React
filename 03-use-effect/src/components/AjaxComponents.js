import React, { useEffect, useState } from 'react'

export const AjaxComponents = () => {

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errores, setErrores] = useState("");

  // Generico
  const getUsuariosEstaticos = () => {
    setUsuarios = ([
      {
        "id": 1,
        "email":"michael.lawson@reqres.in",
        "first_name":"Michael",
        "last_name":"Lawson"
      },
      {
        "id": 2,
        "email":"lindsay.ferguson@reqres.in",
        "first_name":"Lindsay",
        "last_name":"Ferguson"
      },
      {
        "id": 3,
        "email":"tobias.funke@reqres.in",
        "first_name":"Tobias",
        "last_name":"Funke"
      }
    ]);
  }

  const getUsuariosAjaxPms = () => {
    fetch("https://reqres.in/api/users?page=1")
    .then(respuesta => respuesta.json())
    .then(
      resultado_final => {
        setUsuarios(resultado_final.data);
        console.log(usuarios);
    },
      error => {
        console.log(error);
    })
  }

  const getUsuariosAjaxPAW = () => {
    setTimeout(async() => {
      try{
        const peticion = await fetch("https://reqres.in/api/users?page=1");
        const {data} = await peticion.json();

        setUsuarios(data);
        setCargando(false);
      } catch(error){
        setErrores(error.message);
      }
    }, 2000);
  }

  useEffect(() => {
    //getUsuariosEstaticos();
    //getUsuariosAjaxPms();
    getUsuariosAjaxPAW();
  }, []);

  if(errores !== ""){
    // Return cuando haya algun error
    return(
      <div className='errores'>
        {errores}
      </div>
    );
  }
  else if(cargando == true){
    // Return cuando esta todo cargando
    return (
      <div className='cargando'>
        Cargando datos...
      </div>
    );
  }
  else if(cargando == false && errores === ""){
    // Return cuando todo carga bien
    return (
      <div>
        <h2>Listado de usuarios via AJAX</h2>
        <ol className='usuarios'>
          {
            usuarios.map(usuario => {
              return <li key = {usuario.id}>
                          <img src={usuario.avatar} width="30"/>
                          &nbsp;
                          {usuario.first_name} {usuario.last_name}
                      </li>
            })
          }
        </ol>
      </div>
    )
  }
}
