import CreateUser from "../../application/use-cases/users/CreateUser.js";
import GetUsers from "../../application/use-cases/users/GetUsers.js";
import GetUserById from "../../application/use-cases/users/GetUserById.js";
import UpdateUser from "../../application/use-cases/users/UpdateUser.js";
import DeleteUser from "../../application/use-cases/users/DeleteUser.js";
import UserRepositoryMongo from "../repositories/UserRepositoryMongo.js";

// Instancia del repositorio de usuarios con MongoDB
const userRepository = new UserRepositoryMongo();

/**
 * Controlador para crear un nuevo usuario.
 *
 * @async
 * @function createUser
 * @param {import("express").Request} req - Objeto de la solicitud HTTP.
 * @param {import("express").Response} res - Objeto de la respuesta HTTP.
 * @returns {Promise<void>} Retorna un usuario creado en formato JSON.
 *
 * @example
 * // POST /users
 * // Body: { "name": "Ana", "email": "ana@mail.com" }
 */
export const createUser = async (req, res) => {
  try {
    const createUser = new CreateUser(userRepository);
    const user = await createUser.execute(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para obtener todos los usuarios.
 *
 * @async
 * @function getUsers
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un arreglo de usuarios en formato JSON.
 *
 * @example
 * // GET /users
 */
export const getUsers = async (req, res) => {
  try {
    const getUsers = new GetUsers(userRepository);
    const users = await getUsers.execute();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para obtener un usuario por su ID.
 *
 * @async
 * @function getUserById
 * @param {import("express").Request} req - Debe contener `params.id`.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un usuario o un error 404 si no existe.
 *
 * @example
 * // GET /users/:id
 */
export const getUserById = async (req, res) => {
  try {
    const getUserById = new GetUserById(userRepository);
    const user = await getUserById.execute(req.params.id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para actualizar un usuario por su ID.
 *
 * @async
 * @function updateUser
 * @param {import("express").Request} req - Debe contener `params.id` y `body` con datos nuevos.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna el usuario actualizado o un error 404 si no existe.
 *
 * @example
 * // PUT /users/:id
 * // Body: { "name": "Pedro" }
 */
export const updateUser = async (req, res) => {
  try {
    const updateUser = new UpdateUser(userRepository);
    const user = await updateUser.execute(req.params.id, req.body);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Controlador para eliminar un usuario por su ID.
 *
 * @async
 * @function deleteUser
 * @param {import("express").Request} req - Debe contener `params.id`.
 * @param {import("express").Response} res
 * @returns {Promise<void>} Retorna un mensaje de éxito o un error 404 si no existe.
 *
 * @example
 * // DELETE /users/:id
 */
export const deleteUser = async (req, res) => {
  try {
    const deleteUser = new DeleteUser(userRepository);
    const result = await deleteUser.execute(req.params.id);
    if (!result) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
