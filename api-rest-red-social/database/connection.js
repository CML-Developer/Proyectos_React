// Importa el módulo mongoose para interactuar con la base de datos MongoDB
const mongoose = require("mongoose");

// Función asincrónica para establecer la conexión con la base de datos
const connection = async() => {
    try {
        // Conecta a la base de datos MongoDB en el servidor local, utilizando el puerto 27017 y el nombre de la base de datos "red_social"
        await mongoose.connect("mongodb://localhost:27017/red_social");

        // Imprime un mensaje en la consola indicando que la conexión ha sido exitosa
        console.log("Conectado correctamente a bd: red_social");
    }
    catch(error) {
        // Si ocurre un error durante la conexión, imprime el error en la consola y lanza una excepción con un mensaje personalizado
        console.log(error);
        throw new Error("No se ha podido conectar a la base de datos");
    }
}

// Exporta la función "connection" para que pueda ser utilizada en otros archivos
module.exports = {
    connection
};
