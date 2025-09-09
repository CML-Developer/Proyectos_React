// Importaciones de módulos
const express = require('express'); // Importa Express para la creación de rutas
const router = express.Router(); // Crea un enrutador de Express
const FollowController = require('../controllers/follow'); // Importa el controlador de seguimiento de usuarios
const checkAuth = require("../middlewares/auth"); // Importa el middleware de autenticación

// Definición de rutas
router.get("/prueba-follow", FollowController.pruebaFollow); // Ruta de prueba para seguimiento de usuarios
router.post("/save", checkAuth.auth, FollowController.save); // Ruta para guardar un seguimiento de usuario
router.delete("/unfollow/:id", checkAuth.auth, FollowController.unfollow); // Ruta para dejar de seguir a un usuario
router.get("/following/:id?/:page?", checkAuth.auth, FollowController.following); // Ruta para obtener los usuarios seguidos por un usuario
router.get("/followers/:id?/:page?", checkAuth.auth, FollowController.followers); // Ruta para obtener los seguidores de un usuario

// Exportar el enrutador
module.exports = router;
