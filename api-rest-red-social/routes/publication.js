// Importaciones de módulos
const express = require('express'); // Importa Express para la creación de rutas
const router = express.Router(); // Crea un enrutador de Express
const PublicationController = require('../controllers/publication'); // Importa el controlador de publicaciones
const checkAuth = require("../middlewares/auth"); // Importa el middleware de autenticación
const multer = require("multer"); // Importa Multer para el manejo de archivos

// Configuración de almacenamiento para archivos subidos
const almacenamiento = multer.diskStorage({
    destination: function (req, file, cb) { // Define el directorio de destino para los archivos subidos
        cb(null, './uploads/publications/'); // Directorio donde se guardarán las publicaciones
    },
    filename: function (req, file, cb) { // Define el nombre del archivo subido
        cb(null, "pub-" + Date.now() + "-" + file.originalname); // Nombre del archivo con una marca de tiempo
    }
});

const uploads = multer({ storage: almacenamiento }); // Configura Multer con el almacenamiento definido

// Definición de rutas
router.get("/prueba-publication", PublicationController.pruebaPublication); // Ruta de prueba de publicación
router.post("/save", checkAuth.auth, PublicationController.save); // Ruta para guardar una nueva publicación
router.get("/detail/:id", checkAuth.auth, PublicationController.detail); // Ruta para obtener los detalles de una publicación
router.delete("/remove/:id", checkAuth.auth, PublicationController.remove); // Ruta para eliminar una publicación
router.get("/user/:id/:page?", checkAuth.auth, PublicationController.user); // Ruta para obtener las publicaciones de un usuario
router.post("/upload/:id", [checkAuth.auth, uploads.single('file0')], PublicationController.upload); // Ruta para subir archivos multimedia en una publicación
router.get("/media/:file", checkAuth.auth, PublicationController.media); // Ruta para obtener archivos multimedia de una publicación
router.get("/feed/:page?", checkAuth.auth, PublicationController.feed); // Ruta para obtener el feed de publicaciones

// Exportar el enrutador
module.exports = router;
