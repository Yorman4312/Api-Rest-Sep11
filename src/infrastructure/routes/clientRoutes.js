import { Router } from "express";
import {
  createClient,
  getClients,
  getClientById,
  updateClient,
  deleteClient
} from "../controllers/clientController.js";

const router = Router();

/**
 * @module ClientRoutes
 * @description Rutas para la gestión de clientes (CRUD).
 */

/**
 * Crea un nuevo cliente.
 * @name POST /
 * @function
 * @memberof module:ClientRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} req.body - Datos del cliente a crear.
 * @param {Number} req.body.document - Documento del cliente.
 * @param {String} res.body.name - Nombre del cliente.
 * @param {Date} res.body.birthday - Fecha de nacimiento del cliente.
 * @param {String} res.body.address - Dirección de residencia del cliente.
 * @param {Number} re.body.phone - Número de telefono del cliente.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} cliente creado.
 */
router.post("/", createClient);

/**
 * Obtiene todos los clientes.
 * @name GET /
 * @function
 * @memberof module:ClientRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Array<Object>} Lista de clientes.
 */
router.get("/", getClients);

/**
 * Obtiene un cliente por su ID.
 * @name GET /:id
 * @function
 * @memberof module:ClientRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.res.body.id - ID del cliente a obtener.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} cliente encontrado o error 404 si no existe.
 */
router.get("/:id", getClientById);

/**
 * Actualiza un cliente por su ID.
 * @name PUT /:id
 * @function
 * @memberof module:ClientRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.res.body.id - ID del cliente a actualizar.
 * @param {Object} req.body - Datos a actualizar del cliente.
 * @param {Number} [req.body.document] - Documento del cliente.
 * @param {String} [res.body.name] - Nombre del cliente.
 * @param {Date} [res.body.birthday] - Fecha de nacimiento del cliente.
 * @param {String} [res.body.address] - Dirección de residencia del cliente.
 * @param {Number} [res.body.phone] - Número de telefono del cliente.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} cliente actualizado o error 404 si no existe.
 */
router.put("/:id", updateClient);

/**
 * Elimina un cliente por su ID.
 * @name DELETE /:id
 * @function
 * @memberof module:ClientRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {String} req.res.body.id - ID del cliente a eliminar.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} Mensaje de confirmación o error 404 si no existe.
 */
router.delete("/:id", deleteClient);

export default router;
