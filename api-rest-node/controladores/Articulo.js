const fs = require("fs");
const path = require("path");
const util = require('util');
const statAsync = util.promisify(fs.stat);
const validator = require("validator");
const Articulo = require("../modelos/Articulo");

const prueba = (req, res) => {

    return res.status(200).json({
        mensaje: "Accion de prueba en el controlador Articulo"
    });
};

const curso = (req, res) => {
    console.log("Se ha ejecutado el endpoint probando");

    return res.status(200).json({
        curso: "Ejercicios Con React",
        autor: "Camilo",
        url: "www.cmlFullStack.com"
    });
};

const crear = async (req, res) => {
    try {
        // Recoger parametros por post a guardar
        let parametros = req.body;

        // Validar datos
        let validar_titulo = !validator.isEmpty(parametros.titulo) &&
            validator.isLength(parametros.titulo, { min: 5, max: undefined });
        let validar_contenido = !validator.isEmpty(parametros.contenido);

        if (!validar_titulo || !validar_contenido) {
            throw new Error("No se ha validado la informacion !!");
        }

        // Crear el objeto a guardar
        const articulo = new Articulo(parametros);

        // Asignar valores a objeto basado en el modelo (manual o automatico)

        // Guardar el articulo en la base de datos
        const articuloGuardado = await articulo.save();

        // Devolver el resultado
        return res.status(200).json({
            status: "success",
            articulo: articuloGuardado,
            mensaje: "Articulo guardado con exito"
        });

    }
    catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Faltan datos por enviar"
        });
    }
};

const listar = async (req, res) => {
    // EL MÉTODO THEN es el que ejecuta la consulta
    let consulta = Articulo.find({})

    //Condicional para validar si es un número o no
    if (isNaN(req.params.ultimos) == false) {
        //limit("NUMBER") //Devuelve solo "N" resultados
        consulta.limit(req.params.ultimos);
    }

    //FILTROS PARA DEVOLVER VALORES DE LA DB
    consulta.sort({ fecha: -1 }); //Ordena los resultados de más reciente a más antiguo
    consulta.then((articulos) => {
        console.log("Ha entrado a consulta de artículos exitosa");
        return res.status(200).send({
            status: "success",
            parametro: req.params.ultimos,
            cantidad: articulos.length,
            articulos
        })
    }).catch((error) => {
        return res.status(404).json({
            status: "error",
            mensaje: "No se han encontrado artículos"
        });
    });
}

const uno = async (req, res) => {

    //Recoger un id por la URL
    let id = req.params.id;

    //Buscar el artículo
    Articulo.findById(id).then((articulo) => {

        //Devolver resultado
        return res.status(200).json({
            status: "success",
            articulo
        })
    }).catch((error) => {
        return res.status(404).json({
            status: "error",
            mensaje: "No se ha encontrado el articulo"
        });
    })

};

const borrar = async (req, res) => {

    //Recoger un id por la URL
    let articulo_id = req.params.id;

    //Buscar el artículo
    Articulo.findOneAndDelete({ _id: articulo_id }).then((articuloBorrado) => {
        //Devolver resultado
        return res.status(200).json({
            status: "success",
            articulo: articuloBorrado,
            mensaje: "metodo borrar"
        })
    }).catch((error) => {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al borrar el articulo"
        });
    })

};

const editar = async (req, res) => {
    try {
        //Recoger un id por la URL
        let articulo_id = req.params.id;

        // Recoger parametros por post a guardar
        let parametros = req.body;

        // Validar datos
        let validar_titulo = !validator.isEmpty(parametros.titulo) &&
            validator.isLength(parametros.titulo, { min: 5, max: undefined });
        let validar_contenido = !validator.isEmpty(parametros.contenido);

        if (!validar_titulo || !validar_contenido) {
            throw new Error("No se ha validado la informacion !!");
        }

        //Buscar el artículo
        Articulo.findOneAndUpdate({ _id: articulo_id }, req.body, { new: true }).then((articuloActualizado) => {
            //Devolver resultado
            return res.status(200).json({
                status: "success",
                articulo: articuloActualizado,
                mensaje: "metodo actualizar"
            })
        }).catch((error) => {
            return res.status(500).json({
                status: "error",
                mensaje: "Error al actualizar el articulo"
            });
        })
    }
    catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Faltan datos por enviar"
        });
    }
}

const subir = (req, res) => {

    if (!req.file && !req.files) {
        return res.status(404).json({
            status: "error",
            mensaje: "peticion invalida"
        })
    }

    // Conseguir el nombre del archivo 
    let archivo = req.file.originalname;


    // Extension de archivo
    let archivo_split = archivo.split("\.");
    let extension = archivo_split[1]

    //comprobar extension correcta
    if (extension != 'png' && extension != 'jpg' && extension != 'jpeg' && extension != "gif") {
        // Borrar archivo  la respuesta 
        fs.unlink(req.file.path, (error) => {
            return res.status(300).json({
                status: "error",
                mensaje: "Extension invalida"

            })
        })
    } else {

        // Recorger id articulo a editar
        let articuloId = req.params.id;

        // Buscar y actualizar articulo
        Articulo.findOneAndUpdate({ _id: articuloId }, { imagen: req.file.filename }, { new: true }).then((articuloActualizado) => {
            //Devolver resultado
            if (!articuloActualizado) {
                return res.status(500).json({
                    status: "error",
                    mensaje: "Error al actualizar"
                });
            }

            // Devolver respuesta
            return res.status(200).json({
                status: "success",
                articulo: articuloActualizado,
                fichero: req.file
            })
        });
    }
}

const imagen = async (req, res) => {
    try {
        let fichero = req.params.fichero;
        let ruta_fisica = "./imagenes/articulos/" + fichero;

        // Utilizar statAsync para obtener información sobre el archivo
        const stats = await statAsync(ruta_fisica);

        if (stats.isFile()) {
            return res.sendFile(path.resolve(ruta_fisica));
        } else {
            return res.status(500).json({
                status: "error",
                mensaje: "Error al subir la imagen"
            });
        }
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al subir la imagen"
        });
    }
};

const buscar = async (req, res) => {
    try {
        // Sacar el string de la búsqueda
        let busqueda = req.params.busqueda;

        // Find OR
        const articulosEncontrados = await Articulo.find({
            $or: [
                { "titulo": { "$regex": busqueda, "$options": "i" } },
                { "contenido": { "$regex": busqueda, "$options": "i" } }
            ]
        }).sort({ fecha: -1 });

        if (!articulosEncontrados || articulosEncontrados.length <= 0) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se han encontrado artículos"
            });
        } else {
            return res.status(200).json({
                status: "success",
                articulos: articulosEncontrados
            });
        }
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error interno del servidor"
        });
    }
};


module.exports = {
    prueba,
    curso,
    crear,
    listar,
    uno,
    borrar,
    editar,
    subir,
    imagen,
    buscar
}
