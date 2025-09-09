const { Schema, model } = require('mongoose'); // Importa el Schema y el model de Mongoose
const mongoosePaginate = require('mongoose-paginate-v2'); // Importa el plugin de paginación de Mongoose

// Define el esquema para el modelo Publication
const PublicationSchema = Schema({
    user: { // Campo para almacenar el ID del usuario que realiza la publicación
        type: Schema.Types.ObjectId, // Tipo de dato: ObjectId
        ref: 'User' // Hace referencia al modelo User
    },
    text: { // Campo para almacenar el texto de la publicación
        type: String, // Tipo de dato: String
        required: true // Requerido: sí
    },
    file: String, // Campo para almacenar el nombre del archivo adjunto (opcional)
    created_at: { // Campo para almacenar la fecha de creación de la publicación
        type: Date, // Tipo de dato: Date
        default: Date.now // Valor por defecto: fecha y hora actual
    }
});

// Aplica el plugin de paginación al esquema
PublicationSchema.plugin(mongoosePaginate);

// Exporta el modelo Publication, utilizando el esquema PublicationSchema y especificando el nombre de la colección en la base de datos como "publications"
module.exports = model("Publication", PublicationSchema, "publications");
