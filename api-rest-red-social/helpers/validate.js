// Importa el módulo validator para realizar validaciones de datos
const validator = require("validator");

// Función para validar los parámetros recibidos
const validate = (params) => {
    // Validar el nombre
    let name = !validator.isEmpty(params.name) && // Comprueba que el nombre no esté vacío
        validator.isLength(params.name, { min: 3, max: undefined }) && // Comprueba la longitud del nombre
        validator.isAlpha(params.name, "es-ES"); // Comprueba que el nombre contenga solo caracteres alfabéticos en español

    // Validar el apellido
    let surname = !validator.isEmpty(params.surname) &&
        validator.isLength(params.surname, { min: 3, max: undefined }) &&
        validator.isAlpha(params.surname, "es-ES");

    // Validar el apodo (nick)
    let nick = !validator.isEmpty(params.nick) &&
        validator.isLength(params.nick, { min: 3, max: undefined });

    // Validar el correo electrónico
    let email = !validator.isEmpty(params.email) &&
        validator.isEmail(params.email, { min: 3, max: undefined });

    // Validar la contraseña
    let password = !validator.isEmpty(params.password);

    // Si se proporciona una biografía, validarla
    if (params.bio) {
        let bio = validator.isLength(params.bio, { min: 3, max: 255 });
    }

    // Comprobar si alguna validación ha fallado y lanzar un error si es así
    if (!name || !surname || !nick || !email || !password || !bio) {
        throw new Error("No ha superado la validación");
    }
    else {
        console.log("Validación superada");
    }
}
