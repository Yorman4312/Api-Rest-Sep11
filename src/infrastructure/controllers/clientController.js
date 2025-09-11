import CreateClient from "../../application/use-cases/clients/CreateClient.js";
import GetClients from "../../application/use-cases/clients/GetClients.js";
import GetClientById from "../../application/use-cases/clients/GetClientById.js";
import UpdateClient from "../../application/use-cases/clients/UpdateClient.js";
import DeleteClient from "../../application/use-cases/clients/DeleteClient.js";
import ClientRepositoryMongo from "../repositories/ClientRepositoryMongo.js";

// Instancia del repositorio de clientes con MongoDB
const clientRepository = new ClientRepositoryMongo();

/**
 * Controlador para crear un nuevo cliente.
 *
 * @async
 * @function createClient
 * @param {import("express").Request} req - Objeto de la solicitud HTTP.
 * @param {import("express").Response} res - Objeto de la respuesta HTTP.
 * @returns {Promise<void>} Retorna un cliente creado en formato JSON.
 *
 * @example
 * // POST /clients
 * // Body: { "document": 123456789, "name": "Ana", "birthday": "September 11, 2005 10:25_05", "address": "Cr 73 #21-30", "phone": 3208402954 }
 */
export const createClient = async (req, res) => {
  try {
    const createClient = new CreateClient(clientRepository);
    const client = await createClient.execute(req.body);
    res.status(201).json(client);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para obtener todos los clientes.
 *
 * @async
 * @function getClients
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un arreglo de clientes en formato JSON.
 *
 * @example
 * // GET /clients
 */
export const getClients = async (req, res) => {
  try {
    const getClients = new GetClients(clientRepository);
    const clients = await getClients.execute();
    res.json(clients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para obtener un cliente por su ID.
 *
 * @async
 * @function GetClientById
 * @param {import("express").Request} req - Debe contener `params.id`.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un cliente o un error 404 si no existe.
 *
 * @example
 * // GET /clients/:id
 */
export const getClientById = async (req, res) => {
  try {
    const getClientById = new GetClientById(clientRepository);
    const client = await getClientById.execute(req.params.id);
    if (!client) return res.status(404).json({ message: "❌ cliente no encontrado ❌" });
    res.json(client);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para actualizar un cliente por su ID.
 *
 * @async
 * @function updateClient
 * @param {import("express").Request} req - Debe contener `params.id` y `body` con datos nuevos.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna el cliente actualizado o un error 404 si no existe.
 *
 * @example
 * // PUT /clients/:id
 * // Body: { "name": "Pedro" }
 */
export const updateClient = async (req, res) => {
  try {
    const updateClient = new UpdateClient(clientRepository);
    const client = await updateClient.execute(req.params.id, req.body);
    if (!client) return res.status(404).json({ message: "❌ cliente no encontrado ❌" });
    res.json(client);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para eliminar un cliente por su ID.
 *
 * @async
 * @function deleteClient
 * @param {import("express").Request} req - Debe contener `params.id`.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un mensaje de éxito o un error 404 si no existe.
 *
 * @example
 * // DELETE /clients/:id
 */
export const deleteClient = async (req, res) => {
  try {
    const deleteClient = new DeleteClient(clientRepository);
    const result = await deleteClient.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "❌ cliente no encontrado ❌" });
    res.json({ message: "✅ cliente eliminado correctamente ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
