const mongoose = require("mongoose");

const conexion = async() => {
    try{

        await mongoose.connect("mongodb://localhost:27017/mi_blog");

        // Parametros dentro del objeto solo en caso de aviso o error
        // useNewUrlParser: true
        // useUnifiedTopology: true
        // useCreateIndex: true

        console.log("Conectado correctamente a la base de datos");
    }
    catch(error){
        console.log(error);
        throw new Error("No se ja podido conectar a la base de datos");
    }
}

module.exports = {
    conexion
};
