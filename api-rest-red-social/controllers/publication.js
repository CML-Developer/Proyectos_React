// Importar modelo de Publicación
const Publication = require("../models/publication");

// Importar módulos
const fs = require("fs");
const path = require("path");

// Importar servicios
const followService = require("../services/followUserIds");

// Acción de prueba para la publicación
const pruebaPublication = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: Controller/publication.js"
    });
};

// Guardar una nueva publicación
const save = (req, res) => {
    // Recoger datos del cuerpo de la petición
    const params = req.body;

    // Si el texto de la publicación no se proporciona, enviar respuesta de error
    if (!params.text) {
        return res.status(400).send({
            status: "error",
            message: "Debes enviar el texto de la publicación"
        });
    }

    // Crear y rellenar el objeto de la nueva publicación
    let newPublication = new Publication(params);
    newPublication.user = req.user.id;

    // Guardar el objeto de la nueva publicación en la base de datos
    newPublication.save().then(publicationStored => {
        if (!publicationStored) {
            return res.status(400).send({
                status: "error",
                message: "No se ha guardado la publicación"
            });
        }

        // Devolver respuesta de éxito
        return res.status(200).send({
            status: "success",
            message: "Publicación guardada",
            publicationStored
        });

    }).catch(error => {
        return res.status(400).send({
            status: "error",
            message: "Error, no se ha guardado la publicación"
        });
    });
}

// Obtener y mostrar detalles de una publicación
const detail = (req, res) => {
    // Obtener el ID de la publicación de la URL
    const publicationId = req.params.id;

    // Buscar la publicación por su ID
    Publication.findById(publicationId).then(publicationStored => {
        if (!publicationStored) {
            return res.status(404).send({
                status: "error",
                message: "No existe la publicación"
            });
        }

        // Devolver detalles de la publicación encontrada
        return res.status(200).send({
            status: "success",
            message: "Mostrar publicación",
            publication: publicationStored
        });
    }).catch(error => {
        return res.status(404).send({
            status: "error",
            message: "Error, no existe la publicación"
        });
    })

}

// Eliminar una publicación
const remove = (req, res) => {
    // Obtener el ID de la publicación a eliminar de la URL
    const publicationId = req.params.id;

    // Encuentra el documento por su ID y elimínalo
    Publication.findByIdAndRemove({ "user": req.user.id, "_id": publicationId }).then(publicationRemoved => {
        if (!publicationRemoved) {
            return res.status(500).send({
                status: "error",
                message: "No se ha eliminado la publicación"
            });
        }

        // Devolver respuesta de éxito con la publicación eliminada
        return res.status(200).send({
            status: "success",
            message: "Publicación eliminada correctamente",
            publication: publicationRemoved
        });
    }).catch(error => {
        return res.status(500).send({
            status: "error",
            message: "Error, no se ha eliminado la publicación"
        });
    });
};

// Listar publicaciones de un usuario
const user = async (req, res) => {
    // Obtener el ID del usuario de la URL
    const userId = req.params.id;

    // Comprobar si se proporciona el número de página, de lo contrario, usar la página 1
    let page = parseInt(req.params.page) || 1;

    // Número de publicaciones por página que se desea mostrar
    let itemsPerPage = 2;

    // Opciones de la paginación
    const query = { user: userId };
    const options = {
        select: "-created_at",
        page: page,
        limit: itemsPerPage,
        sort: { created_at: -1 },
        populate: [{
            path: "user",
            select: "-password -role -email -__v"
        }],
        collation: {
            locale: "es",
        },
    };

    // Realizar la consulta paginada de las publicaciones del usuario
    const publications = await Publication.paginate(query, options);

    // Si no se encontraron publicaciones, enviar respuesta de error
    if (publications.length <= 0) {
        return res.status(404).send({
            status: "error",
            message: "No hay publicaciones para mostrar"
        });
    }

    // Devolver las publicaciones del usuario con detalles y paginación
    return res.status(200).send({
        status: "success",
        message: "Publicaciones del perfil de un usuario",
        user: req.user,
        publications: publications.docs,
        total: publications.totalDocs,
        pages: publications.totalPages
    });

}


// Subir archivos multimedia a una publicación
const upload = (req, res) => {
    // Obtener el ID de la publicación
    const publicationId = req.params.id;

    // Recoger el fichero de imagen y comprobar que existe
    if (!req.file) {
        return res.status(404).send({
            status: "error",
            message: "La petición no incluye la imagen"
        });
    }

    // Obtener el nombre del archivo
    let image = req.file.originalname;

    // Extraer la extensión del archivo
    const imageSplit = image.split("\.");
    const extension = imageSplit[1];

    // Comprobar la extensión del archivo
    if (extension != 'png' && extension != 'jpg' && extension != 'jpeg' && extension != 'gif') {

        // Si la extensión no es válida, borrar el archivo
        const filePath = req.file.path;
        const fileDeleted = fs.unlinkSync(filePath);

        // Devolver una respuesta de error
        return res.status(400).send({
            status: "error",
            message: "Extensión del archivo inválida o nombre demasiado largo"
        });
    }

    // Si la extensión es válida, guardar la imagen en la base de datos
    Publication.findByIdAndUpdate({ "user": req.user.id, "_id": publicationId }, { file: req.file.filename }, { new: true }).then(publicationUpdated => {
        if (!publicationUpdated) {
            return res.status(500).send({
                status: "error",
                message: "Error en la subida de la imagen"
            });
        }
        return res.status(200).send({
            status: "success",
            publication: publicationUpdated,
            file: req.file
        });
    }).catch(error => {
        return res.status(500).send({
            status: "error",
            message: "Error en la subida de la imagen"
        });
    });
}

// Devolver archivos multimedia (imágenes)
const media = (req, res) => {
    // Obtener el parámetro de la URL
    const file = req.params.file;

    // Montar la ruta real de la imagen
    const filePath = "./uploads/publications/" + file;

    // Comprobar si existe la imagen
    fs.stat(filePath, (error, exists) => {
        if (!exists) {
            return res.status(404).send({
                status: "error",
                message: "No existe la imagen"
            });
        }

        // Devolver el archivo
        return res.sendFile(path.resolve(filePath));
    });
};

// Listar todas las publicaciones del feed
const feed = async (req, res) => {
    // Comprobar si se proporciona el número de página, de lo contrario, usar la página 1
    let page = parseInt(req.params.page) || 1;
    let itemsPerPage = 2; // Publicaciones por página que se desean mostrar

    try {
        // Obtener los IDs de los usuarios seguidos por el usuario autenticado
        const myFollows = await followService.followUserIds(req.user.id);

        // Agregar el ID del usuario autenticado a la lista de usuarios seguidos
        myFollows.following.push(req.user.id);

        // Opciones de paginación y búsqueda
        const options = {
            page: page,
            limit: itemsPerPage,
            sort: { created_at: -1 },
            populate: [{
                path: "user",
                select: "-password -created_at -role -email -__v"
            }],
            collation: {
                locale: "es",
            },
        };

        // Buscar las publicaciones de los usuarios seguidos
        const publications = await Publication.paginate({ user: { "$in": myFollows.following } }, options);

        // Si no se encontraron publicaciones, enviar una respuesta de error
        if (publications.length <= 0) {
            return res.status(404).send({
                status: "error",
                message: "No hay publicaciones para mostrar"
            });
        }

        // Devolver las publicaciones del feed con detalles y paginación
        return res.status(200).send({
            status: "success",
            message: "Feed de publicaciones",
            following: myFollows.following,
            total: publications.totalDocs,
            pages: publications.totalPages,
            publications: publications.docs
        });
    } catch (error) {
        return res.status(500).send({
            status: "error",
            message: "No se han listado las publicaciones del feed"
        });
    }
}

// Exportar las funciones de controlador de publicación
module.exports = {
    pruebaPublication,
    save,
    detail,
    remove,
    user,
    upload,
    media,
    feed
};
