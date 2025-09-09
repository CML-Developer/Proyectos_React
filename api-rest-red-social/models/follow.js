const { Schema, model } = require('mongoose'); // Importa el Schema y el model de Mongoose
const mongoosePaginate = require('mongoose-paginate-v2'); // Importa el plugin de paginación de Mongoose

// Define el esquema para el modelo Follow
const FollowSchema = Schema({
    user: { // Campo para almacenar el ID del usuario que realiza el seguimiento
        type: Schema.ObjectId, // Tipo de dato: ObjectId
        ref: 'User' // Hace referencia al modelo User
    },
    followed: { // Campo para almacenar el ID del usuario seguido
        type: Schema.ObjectId, // Tipo de dato: ObjectId
        ref: 'User' // Hace referencia al modelo User
    },
    created_at: { // Campo para almacenar la fecha de creación del seguimiento
        type: Date, // Tipo de dato: Date
        default: Date.now // Valor por defecto: fecha y hora actual
    }
});

// Aplica el plugin de paginación al esquema
FollowSchema.plugin(mongoosePaginate);

// Exporta el modelo Follow, utilizando el esquema FollowSchema y especificando el nombre de la colección en la base de datos como "follows"
module.exports = model("Follow", FollowSchema, "follows");
