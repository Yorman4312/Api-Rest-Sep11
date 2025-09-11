import CreateOrder from "../../application/use-cases/orders/CreateOrder.js";
import GetOrders from "../../application/use-cases/orders/GetOrders.js";
import GetOrderById from "../../application/use-cases/orders/GetOrderById.js";
import UpdateOrder from "../../application/use-cases/orders/UpdateOrder.js";
import DeleteOrder from "../../application/use-cases/orders/DeleteOrder.js";
import OrderRepositoryMongo from "../repositories/OrderRepositoryMongo.js";

// Instancia del repositorio de peidos con MongoDB
const orderRepository = new OrderRepositoryMongo();

/**
 * Controlador para crear un nuevo pedido.
 *
 * @async
 * @function createOrder
 * @param {import("express").Request} req - Objeto de la solicitud HTTP.
 * @param {import("express").Response} res - Objeto de la respuesta HTTP.
 * @returns {Promise<void>} Retorna un pedido creado en formato JSON.
 *
 * @example
 * // POST /orders
 * // Body: { "name": "Ana", "phone": 323315512, "date": new Date(), "items": ["Apple", 8, 800]. "delivery": true, "addres": Cr 73 #21-30, "total": (items[1] * items[2]) + domicilio }
 */
export const createOrder = async (req, res) => {
  try {
    const createOrder = new CreateOrder(orderRepository);
    const order = await createOrder.execute(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para obtener todos los pedidos.
 *
 * @async
 * @function getOrders
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un arreglo de pedidos en formato JSON.
 *
 * @example
 * // GET /orders
 */
export const getOrders = async (req, res) => {
  try {
    const getOrders = new GetOrders(orderRepository);
    const orders = await getOrders.execute();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para obtener un pedido por su ID.
 *
 * @async
 * @function getOrderById
 * @param {import("express").Request} req - Debe contener `params.id`.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un pedido o un error 404 si no existe.
 *
 * @example
 * // GET /orders/:id
 */
export const getOrderById = async (req, res) => {
  try {
    const getOrderById = new GetOrderById(orderRepository);
    const order = await getOrderById.execute(req.params.id);
    if (!order) return res.status(404).json({ message: "❌ Pedido no encontrado ❌" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para actualizar un pedido por su ID.
 *
 * @async
 * @function updateOrder
 * @param {import("express").Request} req - Debe contener `params.id` y `body` con datos nuevos.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna el pedido actualizado o un error 404 si no existe.
 *
 * @example
 * // PUT /orders/:id
 * // Body: { "name": "Pedro" }
 */
export const updateOrder = async (req, res) => {
  try {
    const updateOrder = new UpdateOrder(orderRepository);
    const order = await updateOrder.execute(req.params.id, req.body);
    if (!order) return res.status(404).json({ message: "❌ Pedido no encontrado ❌" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para eliminar un pedido por su ID.
 *
 * @async
 * @function deleteOrder
 * @param {import("express").Request} req - Debe contener `params.id`.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un mensaje de éxito o un error 404 si no existe.
 *
 * @example
 * // DELETE /orders/:id
 */
export const deleteOrder = async (req, res) => {
  try {
    const deleteOrder = new DeleteOrder(orderRepository);
    const result = await deleteOrder.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "❌ Pedido no encontrado ❌" });
    res.json({ message: "✅ Pedido eliminado correctamente ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
