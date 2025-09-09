// Importar dependencias
const { connection } = require("./database/connection"); // Importa la función de conexión a la base de datos
const express = require('express'); // Importa el framework Express
const cors = require('cors'); // Importa el módulo para habilitar el intercambio de recursos de origen cruzado (CORS)

// Mensaje de bienvenida
console.log('API NODE para RED SOCIAL arrancada'); // Imprime un mensaje de inicio en la consola

// Conexion a las bd
connection(); // Establece la conexión a la base de datos

// Crear servidor node
const app = express(); // Crea una instancia de la aplicación Express
const puerto = 3700; // Puerto en el que se ejecutará el servidor

// Configurar cors
app.use(cors()); // Habilita el intercambio de recursos de origen cruzado (CORS)

// Convertir datos del body a objetos js
app.use(express.json()); // Middleware para analizar JSON en las solicitudes entrantes
app.use(express.urlencoded({ extended: true })) // Middleware para analizar datos codificados en la URL en las solicitudes entrantes

// Ruta de prueba
app.get('/ruta-prueba', (req, res) => { // Define una ruta de prueba que responde con un objeto JSON
    return res.status(200).json(
        {
            "id": 1,
            "nombre": "Ruta de prueba"
        }
    );
});

// Cargar conf rutas
const UserRoutes = require('./routes/user'); // Importa las rutas relacionadas con los usuarios
const PublicationRoutes = require('./routes/publication'); // Importa las rutas relacionadas con las publicaciones
const FollowRoutes = require('./routes/follow'); // Importa las rutas relacionadas con los seguidores

app.use("/api/user", UserRoutes); // Usa las rutas relacionadas con los usuarios bajo la ruta /api/user
app.use("/api/publication", PublicationRoutes); // Usa las rutas relacionadas con las publicaciones bajo la ruta /api/publication
app.use("/api/follow", FollowRoutes); // Usa las rutas relacionadas con los seguidores bajo la ruta /api/follow

// Poner servidor a escuchar peticiones http
app.listen(puerto, () => { // Inicia el servidor y lo pone a la escucha en el puerto especificado
    console.log('Servidor de node corriendo en el puerto: ', puerto); // Imprime un mensaje indicando que el servidor está en ejecución
})
