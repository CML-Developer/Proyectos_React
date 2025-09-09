const { Schema, model } = require('mongoose'); // Importa el Schema y el model de Mongoose
const mongoosePaginate = require('mongoose-paginate-v2'); // Importa el plugin de paginación de Mongoose

// Define el esquema para el modelo User
const UserSchema = Schema({
    name: { // Campo para almacenar el nombre del usuario
        type: String, // Tipo de dato: String
        required: true // Requerido: sí
    },
    surname: String, // Campo para almacenar el apellido del usuario (opcional)
    bio: String, // Campo para almacenar la biografía del usuario (opcional)
    nick: { // Campo para almacenar el nombre de usuario (nick)
        type: String, // Tipo de dato: String
        required: true, // Requerido: sí
    },
    email: { // Campo para almacenar el correo electrónico del usuario
        type: String, // Tipo de dato: String
        required: true // Requerido: sí
    },
    password: { // Campo para almacenar la contraseña del usuario
        type: String, // Tipo de dato: String
        required: true // Requerido: sí
    },
    role: { // Campo para almacenar el rol del usuario
        type: String, // Tipo de dato: String
        default: 'role_user' // Valor por defecto: 'role_user'
    },
    image: { // Campo para almacenar la URL de la imagen de perfil del usuario
        type: String, // Tipo de dato: String
        default: 'default.png' // Valor por defecto: 'default.png'
    },
    created_at: { // Campo para almacenar la fecha de creación del usuario
        type: Date, // Tipo de dato: Date
        default: Date.now // Valor por defecto: fecha y hora actual
    }
});

// Aplica el plugin de paginación al esquema
UserSchema.plugin(mongoosePaginate);

// Exporta el modelo User, utilizando el esquema UserSchema y especificando el nombre de la colección en la base de datos como "users"
module.exports = model("User", UserSchema, "users");
