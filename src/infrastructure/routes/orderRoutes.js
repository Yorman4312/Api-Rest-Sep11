import { Router } from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
} from "../controllers/orderController.js";

const router = Router();

/**
 * @module OrderRoutes
 * @description Rutas para la gestión de pedidos (CRUD).
 */

/**
 * Crea un nuevo pedido.
 * @name POST /
 * @function
 * @memberof module:OrderRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} req.body - Datos del pedido a crear.
 * @param {string} res.body.name - Nombre del cliente al que se le hará el pedido.
 * @param {Number} res.body.phone - Número de telefono del cliente.
 * @param {Date} res.body.date - Fecha en la que se realizo el pedido.
 * @param {Array} res.body.items - Detalles el pedido (productos, cantidad y precio).
 * @param {Boolean} res.body.delivery - Entrega a domicilio (true or false).
 * @param {String} res.body.address - Dirección de domicilio.
 * @param {Number} res.body.total - Total del pedido.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} pedido creado.
 */
router.post("/", createOrder);

/**
 * Obtiene todos los pedidos.
 * @name GET /
 * @function
 * @memberof module:OrderRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Array<Object>} Lista de pedidos.
 */
router.get("/", getOrders);

/**
 * Obtiene un pedido por su ID.
 * @name GET /:id
 * @function
 * @memberof module:OrderRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.res.body.id - ID del pedido a obtener.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} pedido encontrado o error 404 si no existe.
 */
router.get("/:id", getOrderById);

/**
 * Actualiza un pedido por su ID.
 * @name PUT /:id
 * @function
 * @memberof module:OrderRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {string} req.res.body.id - ID del pedido a actualizar.
 * @param {Object} req.body - Datos a actualizar del pedido.
 * @param {string} [res.body.name] - Nombre del cliente al que se le hará el pedido.
 * @param {Number} [res.body.phone] - Número de telefono del cliente.
 * @param {Date} [res.body.date] - Fecha en la que se realizo el pedido.
 * @param {Array} [res.body.items] - Detalles el pedido (productos, cantidad y precio).
 * @param {Boolean} [res.body.delivery] - Entrega a domicilio (true or false).
 * @param {String} [res.body.address] - Dirección de domicilio.
 * @param {Number} [res.body.total] - Total del pedido.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} pedido actualizado o error 404 si no existe.
 */
router.put("/:id", updateOrder);

/**
 * Elimina un pedido por su ID.
 * @name DELETE /:id
 * @function
 * @memberof module:OrderRoutes
 * @param {Object} req - Objeto de petición HTTP.
 * @param {String} req.res.body.id - ID del pedido a eliminar.
 * @param {Object} res - Objeto de respuesta HTTP.
 * @returns {Object} Mensaje de confirmación o error 404 si no existe.
 */
router.delete("/:id", deleteOrder);

export default router;
