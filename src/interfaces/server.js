import express from "express";
import userRoutes from "../infrastructure/routes/userRoutes.js";
import orderRoutes from "../infrastructure/routes/orderRoutes.js"
import clientRoutes from "../infrastructure/routes/clientRoutes.js"

const app = express();

/**
 * @file app.js
 * @description Configuración principal de la aplicación Express.
 * Se encarga de inicializar la aplicación, habilitar middlewares y definir las rutas base.
 */

/**
 * Inicializa una instancia de la aplicación Express.
 * @constant
 * @type {import("express").Express}
 */

/**
 * Middleware para parsear JSON en las solicitudes entrantes.
 * Transforma automáticamente el cuerpo (`req.body`) en un objeto JavaScript
 * si el contenido de la petición tiene `Content-Type: application/json`.
 */
app.use(express.json());

/**
 * Rutas principales para la gestión de usuarios.
 * Prefijo base: `/api/users`
 *
 * - `POST /api/users` → Crear un usuario
 * - `GET /api/users` → Listar todos los usuarios/pedidos/clientes
 * - `GET /api/users/:id` → Obtener un usuario/pedido/clientes por ID
 * - `PUT /api/users/:id` → Actualizar un usuario/pedido/clientes por ID
 * - `DELETE /api/users/:id` → Eliminar un usuario/pedido/clientes por ID
 */
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/clients", clientRoutes);

/**
 * Exporta la aplicación configurada para ser utilizada en el servidor principal.
 * @exports app
 */
export default app;
