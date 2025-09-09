// Importar dependencias y módulos necesarios
const bcrypt = require("bcrypt"); // Módulo para cifrar contraseñas
const fs = require("fs"); // Módulo para interactuar con el sistema de archivos
const path = require("path"); // Módulo para manejar rutas de archivos

// Importar modelos de la base de datos
const User = require("../models/user"); // Modelo de Usuario
const Follow = require("../models/follow"); // Modelo de Seguimiento de Usuarios
const Publication = require("../models/publication"); // Modelo de Publicación de Usuarios

// Importar servicios y helpers
const jwt = require("../services/jwt"); // Servicio para la generación de tokens JWT
const followService = require("../services/followUserIds"); // Servicio para obtener IDs de usuarios seguidos
const validate = require("../helpers/validate"); // Helper para validar datos de usuarios

// Función de prueba para la ruta del usuario
const pruebaUser = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: Controller/user.js",
        user: req.user // Datos del usuario obtenidos del token de autenticación
    });
};

// Función para registrar un nuevo usuario
const register = (req, res) => {
    // Recoger datos de la petición
    let params = req.body;

    // Comprobar que se envían todos los datos necesarios
    if (!params.name || !params.email || !params.password || !params.nick) {
        return res.status(400).send({
            status: "error",
            message: "Faltan datos por enviar"
        });
    }

    // Validar datos de usuario
    try {
        validate(params);
    } catch (error) {
        return res.status(400).send({
            status: "error",
            message: "Validación no superada"
        });
    }

    // Comprobar si ya existe un usuario con el mismo email o nick
    User.find({
        $or: [
            { email: params.email.toLowerCase() },
            { nick: params.nick.toLowerCase() },
        ],
    }).then(async (users) => {
        if (users && users.length >= 1) {
            return res.status(200).send({
                status: "success",
                message: "El usuario ya existe",
            });
        }

        // Cifrar la contraseña
        let pwd = await bcrypt.hash(params.password, 10);
        params.password = pwd;

        // Crear objeto de usuario con los datos recibidos
        let user_to_save = new User(params);

        // Guardar usuario en la base de datos
        user_to_save.save().then((userStored) => {
            // Devolver respuesta satisfactoria con el usuario creado
            return res.status(200).send({
                status: "success",
                message: "Usuario registrado correctamente",
                user: userStored
            });
        })
    }).catch((error) => {
        return res.status(500).send({
            status: "error",
            message: "Error al guardar el usuario"
        })
    });
};

// Función para realizar el inicio de sesión de un usuario
const login = (req, res) => {
    // Recoger parámetros del body de la petición
    let params = req.body;

    // Comprobar que se envían email y contraseña
    if (!params.email || !params.password) {
        return res.status(400).send({
            status: "error",
            message: "Faltan datos por enviar"
        });
    }

    // Buscar el usuario en la base de datos por email
    User.findOne({ email: params.email })
        .then(user => {
            if (!user) {
                return res.status(404).send({
                    status: "error",
                    message: "No existe el usuario"
                });
            }

            // Comprobar si la contraseña recibida coincide con la contraseña almacenada
            let pwd = bcrypt.compareSync(params.password, user.password);

            if (!pwd) {
                return res.status(400).send({
                    status: "error",
                    message: "No se ha identificado correctamente"
                });
            }

            // Generar token de autenticación
            const token = jwt.createToken(user);

            // Devolver datos del usuario y el token generado
            return res.status(200).send({
                status: "success",
                message: "Te has identificado correctamente",
                user: {
                    id: user._id,
                    name: user.name,
                    nick: user.nick
                },
                token
            });
        })
        .catch(error => {
            return res.status(500).send({
                status: "error",
                message: "Error, no existe el usuario"
            });
        });
}

// Función para obtener el perfil de un usuario
const profile = async (req, res) => {
    // Recibir el parámetro del id de usuario desde la URL
    const id = req.params.id;

    // Consulta para obtener los datos del usuario por su ID
    User.findById(id)
        .select({ password: 0, role: 0 }) // Excluir campos sensibles de la respuesta
        .then(async (userProfile) => {
            if (!userProfile) {
                return res.status(404).send({
                    status: 'error',
                    message: 'Usuario no encontrado'
                });
            }
            // Obtener información de seguimiento (seguidores y seguidos)
            const followInfo = await followService.followThisUser(req.user.id, id);

            // Devolver el perfil del usuario con información de seguimiento
            return res.status(200).send({
                status: 'success',
                user: userProfile,
                following: followInfo.following,
                followers: followInfo.followers
            });

        })
        .catch(error => {
            return res.status(404).send({
                status: "error",
                message: "Error, Usuario no encontrado"
            });
        });
}

// Función para obtener una lista de usuarios paginada
const list = async (req, res) => {
    try {
        // Controlar en qué página estamos
        let page = 1;
        if (req.params.page) {
            page = parseInt(req.params.page);
        }

        // Consulta con mongoose-paginate-v2
        let itemsPerPage = 5;

        const result = await User.paginate({}, {
            page: page,
            limit: itemsPerPage,
            sort: { _id: 1 },
            select: "-password -email -role -__v", // Excluir campos sensibles
        });

        // Verificar si no se encontraron usuarios
        if (!result.docs || result.docs.length === 0) {
            return res.status(404).send({
                status: 'error',
                message: 'No hay usuarios disponibles',
            });
        }

        const paginatedResults = result.docs;
        const total = result.totalDocs; // Cambiado a totalDocs

        // Sacar un array de IDs de los usuarios que me siguen y los que sigo
        const followUserIds = await followService.followUserIds(req.user.id);

        // Devolver el resultado junto con información de seguimiento
        return res.status(200).send({
            status: 'success',
            users: paginatedResults,
            page,
            itemsPerPage,
            total,
            pages: Math.ceil(total / itemsPerPage),
            user_following: followUserIds.following,
            user_follow_me: followUserIds.followers,
        });
    } catch (error) {
        return res.status(500).send({
            status: 'error',
            message: 'Hubo un error al obtener los usuarios',
            error: error.message,
        });
    }
};

// Función para actualizar los datos de un usuario
const update = (req, res) => {
    // Recoger la información del usuario a actualizar
    let userIdentity = req.user;
    let userToUpdate = req.body;

    // Eliminar campos sobrantes
    delete userToUpdate.iat;
    delete userToUpdate.exp;
    delete userToUpdate.role;
    delete userToUpdate.image;

    // Comprobar si hay usuarios duplicados
    User.find({
        $or: [
            { email: userToUpdate.email.toLowerCase() },
            { nick: userToUpdate.nick.toLowerCase() },
        ],
    }).then(async (users) => {

        let userIsset = false;
        users.forEach(user => {
            if (user && user._id != userIdentity.id) {
                userIsset = true
            }
        });

        if (userIsset) {
            return res.status(200).send({
                status: "error",
                message: "El usuario ya existe",
            });
        }

        // Cifrar la contraseña si se proporciona una nueva
        if (userToUpdate.password) {
            let pwd = await bcrypt.hash(userToUpdate.password, 10);
            userToUpdate.password = pwd;
        }
        else{
            delete userToUpdate.password;
        }

        // Buscar y actualizar los datos del usuario
        try {
            let userUpdated = await User.findByIdAndUpdate({ _id: req.user.id }, userToUpdate, { new: true });

            if (!userUpdated) {
                return res.status(500).send({
                    status: "error",
                    message: "Error al actualizar"
                })
            }

            // Devolver la respuesta con los datos actualizados
            return res.status(200).send({
                status: "success",
                message: "Método update",
                user: userToUpdate
            });
        } catch (error) {
            return res.status(500).send({
                status: "error",
                message: "Error al actualizar"
            });
        }
    });
}

// Función para subir una imagen de avatar para un usuario
const upload = (req, res) => {
    // Recoger el fichero de imagen y comprobar que existe
    if (!req.file) {
        return res.status(404).send({
            status: "error",
            message: "La petición no incluye la imagen"
        });
    }

    // Conseguir el nombre del archivo
    let image = req.file.originalname;

    // Sacar la extensión del archivo
    const imageSplit = image.split("\.");
    const extension = imageSplit[1];

    // Comprobar la extensión
    if (extension != 'png' && extension != 'jpg' && extension != 'jpeg' && extension != 'gif') {

        // Si la extensión no es válida, borrar el archivo
        const filePath = req.file.path;
        const fileDeleted = fs.unlinkSync(filePath);

        // Devolver respuesta negativa
        return res.status(400).send({
            status: "error",
            message: "Extensión del fichero inválida o nombre demasiado largo"
        });
    }

    // Si la extensión es válida, guardar la imagen en la base de datos
    User.findByIdAndUpdate({ _id: req.user.id }, { image: req.file.filename }, { new: true }).then(userUpdated => {
        if (!userUpdated) {
            return res.status(500).send({
                status: "error",
                message: "Error en la subida del avatar"
            });
        }
        return res.status(200).send({
            status: "success",
            user: userUpdated,
            file: req.file
        });
    }).catch(error => {
        return res.status(500).send({
            status: "error",
            message: "Error en la subida del avatar"
        });
    });
}

// Función para obtener y mostrar un avatar de usuario
const avatar = (req, res) => {
    // Sacar el parámetro de la URL que indica el nombre del archivo de imagen
    const file = req.params.file;

    // Montar el path real de la imagen
    const filePath = "./uploads/avatars/" + file;

    // Comprobar si la imagen existe
    fs.stat(filePath, (error, exists) => {
        if (!exists) {
            return res.status(404).send({
                status: "error",
                message: "No existe la imagen"
            });
        }

        // Devolver el archivo de imagen
        return res.sendFile(path.resolve(filePath));
    });
};

// Función para obtener contadores de usuarios (número de seguidores, seguidos y publicaciones)
const counters = async (req, res) => {
    // Definir el ID de usuario a utilizar
    let userId = req.user.id;

    // Verificar si se proporcionó un ID de usuario diferente
    if (req.params.id) {
        userId = req.params.id;
    }

    try {
        // Obtener el número de usuarios que sigue el usuario
        const following = await Follow.count({ "user": userId });
        
        // Obtener el número de usuarios que siguen al usuario
        const followed = await Follow.count({ "followed": userId });
        
        // Obtener el número de publicaciones del usuario
        const publications = await Publication.count({ "user": userId });

        // Devolver los contadores obtenidos
        return res.status(200).send({
            userId,
            following: following,
            followed: followed,
            publications: publications
        });
    }
    catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error en los contadores"
        });
    }
}

// Exportar todas las funciones para ser utilizadas en otros archivos
module.exports = {
    pruebaUser,
    register,
    login,
    profile,
    list,
    update,
    upload,
    avatar,
    counters
};
