import { Router } from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = Router();

/**
 * @module UserRoutes
 * @description Rutas para la gestión de usuarios (CRUD).
 */

/**
 * Crea un nuevo usuario.
 * @name POST /
 * @function
 * @memberof module:UserRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} req.body - Datos del usuario a crear.
 * @param {string} req.body.name - Nombre del usuario.
 * @param {string} req.body.email - Correo electrónico del usuario.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} Usuario creado.
 */
router.post("/", createUser);

/**
 * Obtiene todos los usuarios.
 * @name GET /
 * @function
 * @memberof module:UserRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Array<Object>} Lista de usuarios.
 */
router.get("/", getUsers);

/**
 * Obtiene un usuario por su ID.
 * @name GET /:id
 * @function
 * @memberof module:UserRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.params.id - ID del usuario a obtener.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} Usuario encontrado o error 404 si no existe.
 */
router.get("/:id", getUserById);

/**
 * Actualiza un usuario por su ID.
 * @name PUT /:id
 * @function
 * @memberof module:UserRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.params.id - ID del usuario a actualizar.
 * @param {Object} req.body - Datos a actualizar del usuario.
 * @param {string} [req.body.name] - Nuevo nombre del usuario.
 * @param {string} [req.body.email] - Nuevo correo electrónico.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} Usuario actualizado o error 404 si no existe.
 */
router.put("/:id", updateUser);

/**
 * Elimina un usuario por su ID.
 * @name DELETE /:id
 * @function
 * @memberof module:UserRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.params.id - ID del usuario a eliminar.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} Mensaje de confirmación o error 404 si no existe.
 */
router.delete("/:id", deleteUser);

export default router;
