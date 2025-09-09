import { React, useEffect, useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { useParams } from 'react-router-dom';
import { Peticion } from '../../helpers/Peticion';
import { Global } from '../../helpers/Global';

export const Editar = () => {

  const {formulario, enviado, cambiado} = useForm({});
  const [resultado, setResultado] = useState("no_enviado");
  const [articulo, setArticulo] = useState({});
  const params = useParams();

  useEffect(() => {
    conseguirArticulo();
  }, []);

  const conseguirArticulo = async () => {

    const { datos } = await Peticion(Global.url + "articulo/" + params.id, "GET");

    if (datos.status === "success") {
      setArticulo(datos.articulo)
    }
  }

  const editarArticulo = async(e) => {
    e.preventDefault();

    // Recoger datos del formulario
    let nuevoArticulo = formulario;

    // Guardar articulo en el backend
    const {datos} = await Peticion(Global.url + "articulo/" + params.id, "PUT", nuevoArticulo);

    console.log(datos);

    if(datos.status === "success"){
      setResultado("guardado");
    }
    else{
      setResultado("error");
    }

    // subir imagen
    const fileInput = document.querySelector('#file');

    if(datos.status === "success" &&  fileInput.files[0]){
      setResultado("guardado");

      const formData = new FormData();

      formData.append('file0', fileInput.files[0]);

      const subida = await Peticion(Global.url+"subir-imagen/"+datos.articulo._id, "POST", formData, true);

      if(subida.datos.status === "success"){
        setResultado("guardado");
      }
      else{
        setResultado("error");
      }
    }
  }

  return (
    <div className='jumbo'>
      <h1>Editar articulo</h1>
      <h2>Formulario para editar: {articulo.titulo}</h2>
      
      <strong>{resultado == "guardado" ? "Articulo guardado con exito" : ""}</strong>
      <strong>{resultado == "error" ? "Los datos proporcionados son incorrectos" : ""}</strong>

      {/* Montar formulario */}
      <form className='formulario' onSubmit={editarArticulo}>
        <div className='form-group'>
          <label htmlFor='titulo'>Titulo</label>
          <input type='text' name='titulo' defaultValue={articulo.titulo} onChange={cambiado}/>
        </div>

        <div className='form-group'>
          <label htmlFor='contenido'>Contenido</label>
          <textarea type='text' name='contenido' defaultValue={articulo.contenido} onChange={cambiado}/>
        </div>

        <div className='form-group'>
          <label htmlFor='file0'>Imagen</label>
          <div className='mascara'>
              {articulo.imagen != "default.png" && <img src={Global.url + "imagen/" + articulo.imagen} />}
              {articulo.imagen == "default.png" && <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/512px-Unofficial_JavaScript_logo_2.svg.png' />}
            </div>
          <input type='file' name='file0' id='file'/>
        </div>

        <input type='submit' value="Guardar" className='btn btn-success' />
      </form>
    </div>
  )
}
