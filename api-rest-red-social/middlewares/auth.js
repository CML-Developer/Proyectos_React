// Importar módulos
const jwt = require("jwt-simple"); // Importa la librería jwt-simple para trabajar con tokens JWT
const moment = require("moment"); // Importa la librería moment para trabajar con fechas y horas

// Importar clave secreta para firmar los tokens JWT
const libjwt = require("../services/jwt");
const secret = libjwt.secret;

// Middleware de autenticación
exports.auth = (req, res, next) => {
    // Comprobar si llega la cabecera de autenticación
    if (!req.headers.authorization) {
        return res.status(403).send({
            status: "error",
            message: "La petición no tiene la cabecera de autenticación"
        });
    }

    // Limpiar el token (eliminar comillas)
    let token = req.headers.authorization.replace(/['"]+/g, '');

    // Decodificar el token
    try {
        let payload = jwt.decode(token, secret); // Decodifica el token usando la clave secreta

        // Verificar si el token ha expirado
        if (payload.exp <= moment().unix()) {
            return res.status(404).send({
                status: "error",
                message: "Token expirado"
            });
        }

        // Agregar los datos de usuario decodificados al objeto request (req)
        req.user = payload;
    }
    catch (error) {
        return res.status(404).send({
            status: "error",
            message: "Token inválido",
            error
        });
    }

    // Pasar a la ejecución de la siguiente acción del middleware
    next();
}
