// Importar modelos
const follow = require("../models/follow");
const Follow = require("../models/follow");
const User = require("../models/user");

// Importar servicios
const followService = require("../services/followUserIds");

// Acción de prueba
const pruebaFollow = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: Controller/follow.js"
    });
};

// Acción para guardar un seguimiento (seguir a un usuario)
const save = (req, res) => {
    // Obtener datos del cuerpo de la solicitud
    const params = req.body;

    // Obtener ID del usuario autenticado
    const identity = req.user;

    // Crear objeto de seguimiento con el modelo Follow
    let userToFollow = new Follow({
        user: identity.id,
        followed: params.followed
    });

    // Guardar el objeto en la base de datos
    userToFollow.save().then(followStored => {
        if (!followStored) {
            return res.status(500).send({
                status: "error",
                message: "No se ha podido seguir al usuario"
            });
        }
        return res.status(200).send({
            status: "success",
            message: "Seguimiento guardado exitosamente",
            identity: req.user,
            userToFollow
        });
    }).catch(error => {
        return res.status(500).send({
            status: "error",
            message: "No se ha podido seguir al usuario"
        });
    });
}

// Acción para dejar de seguir a un usuario
const unfollow = (req, res) => {
    // Obtener el ID del usuario autenticado
    const userId = req.user.id;

    // Obtener el ID del usuario que se sigue y se quiere dejar de seguir
    const followedId = req.params.id;

    // Buscar la coincidencia y eliminarla
    Follow.deleteOne({
        "user": userId,
        "followed": followedId
    }).then(followDeleted => {
        if (!followDeleted) {
            return res.status(500).send({
                status: "error",
                message: "No has dejado de seguir a nadie"
            });
        }

        return res.status(200).send({
            status: "success",
            message: "Dejaste de seguir al usuario correctamente"
        });
    }).catch(error => {
        return res.status(500).send({
            status: "error",
            message: "No has dejado de seguir a nadie"
        });
    });
}

// Acción para listar los usuarios que se están siguiendo
const following = async (req, res) => {
    // Obtener el ID del usuario autenticado
    let userId = req.user.id;

    // Comprobar si se proporciona el ID en los parámetros de la URL
    if (req.params.id) {
        userId = req.params.id;
    }

    // Comprobar si se proporciona el número de página, de lo contrario, usar la página 1
    let page = parseInt(req.params.page) || 1;

    // Usuarios por página que se desean mostrar
    let itemsPerPage = 2;

    // Opciones de paginación
    const query = { user: userId };
    const options = {
        select: "name password",
        page: page,
        limit: itemsPerPage,
        sort: { created_at: -1 },
        populate: [{
            path: "user followed",
            select: "-password -role -email -__v"
        }],
        collation: {
            locale: "es",
        },
    };

    const follows = await Follow.paginate(query, options);

    if (!follows) {
        return res.status(500).send({
            status: "error",
            message: "No hay usuarios que estés siguiendo para mostrar"
        });
    }

    // Obtener un array de IDs de los usuarios que te siguen y los que sigues
    let followUserIds = await followService.followUserIds(req.user.id);

    return res.status(200).send({
        status: "success",
        message: "Listado de usuarios que estás siguiendo",
        userId,
        follows: follows.docs,
        total: follows.totalDocs,
        pages: follows.totalPages,
        user_following: followUserIds.following,
        user_follow_me: followUserIds.followers
    });
}

// Acción para listar los usuarios que te están siguiendo
const followers = async (req, res) => {
    // Obtener el ID del usuario autenticado
    let userId = req.user.id;

    // Comprobar si se proporciona el ID en los parámetros de la URL
    if (req.params.id) {
        userId = req.params.id;
    }

    // Comprobar si se proporciona el número de página, de lo contrario, usar la página 1
    let page = parseInt(req.params.page) || 1;

    // Usuarios por página que se desean mostrar
    let itemsPerPage = 2;

    // Opciones de paginación
    const query = { followed: userId };
    const options = {
        select: "name password",
        page: page,
        limit: itemsPerPage,
        sort: { created_at: -1 },
        populate: [{
            path: "user followed",
            select: "-password -role -email -__v"
        }],
        collation: {
            locale: "es",
        },
    };

    const follows = await Follow.paginate(query, options);

    if (!follows) {
        return res.status(500).send({
            status: "error",
            message: "No hay usuarios que te estén siguiendo para mostrar"
        });
    }

    // Obtener un array de IDs de los usuarios que te siguen y los que sigues
    let followUserIds = await followService.followUserIds(req.user.id);

    return res.status(200).send({
        status: "success",
        message: "Listado de usuarios que te están siguiendo",
        userId,
        follows: follows.docs,
        total: follows.totalDocs,
        pages: follows.totalPages,
        user_following: followUserIds.following,
        user_follow_me: followUserIds.followers
    });
}

// Exportar las acciones del controlador de seguimiento
module.exports = {
    pruebaFollow,
    save,
    unfollow,
    following,
    followers
};
