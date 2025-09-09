// Importaciones de módulos
const express = require('express'); // Importa Express para la creación de rutas
const router = express.Router(); // Crea un enrutador de Express
const multer = require("multer"); // Importa Multer para el manejo de archivos
const UserController = require('../controllers/user'); // Importa el controlador de usuario
const checkAuth = require("../middlewares/auth"); // Importa el middleware de autenticación

// Configuración de almacenamiento para archivos subidos
const almacenamiento = multer.diskStorage({
    destination: function (req, file, cb) { // Define el directorio de destino para los archivos subidos
        cb(null, './uploads/avatars/'); // Directorio donde se guardarán los archivos
    },
    filename: function (req, file, cb) { // Define el nombre del archivo subido
        cb(null, "avatar-" + Date.now() + "-" + file.originalname); // Nombre del archivo con una marca de tiempo
    }
});

const uploads = multer({ storage: almacenamiento }); // Configura Multer con el almacenamiento definido

// Definición de rutas
router.get("/prueba-usuario", checkAuth.auth, UserController.pruebaUser); // Ruta de prueba de usuario autenticado
router.post("/register", UserController.register); // Ruta para registrar un usuario
router.post("/login", UserController.login); // Ruta para iniciar sesión de usuario
router.get("/profile/:id", checkAuth.auth, UserController.profile); // Ruta para obtener el perfil de un usuario
router.get("/list/:page?", checkAuth.auth, UserController.list); // Ruta para obtener una lista de usuarios
router.put("/update", checkAuth.auth, UserController.update); // Ruta para actualizar la información de un usuario
router.post("/upload", [checkAuth.auth, uploads.single("file0")], UserController.upload); // Ruta para subir archivos de usuario
router.get("/avatar/:file", UserController.avatar); // Ruta para obtener el avatar de un usuario
router.get("/counters/:id", checkAuth.auth, UserController.counters); // Ruta para obtener los contadores de un usuario

// Exportar el enrutador
module.exports = router;
