import mongoose from "mongoose";

/**
 * Esquema de usuario para MongoDB.
 *
 * Define la estructura que tendrán los documentos de usuario en la colección
 * de MongoDB. En este caso, cada usuario tiene:
 * - `name`: Nombre del usuario (String).
 * - `email`: Correo electrónico del usuario (String).
 */
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  status: Boolean
});

/**
 * Modelo de usuario basado en el esquema `UserSchema`.
 * Este modelo permite interactuar con la colección `users`
 * en MongoDB a través de Mongoose.
 */
const UserModel = mongoose.model("User", UserSchema);

/**
 * Repositorio de usuarios usando MongoDB.
 *
 * Esta clase implementa los métodos de persistencia
 * para la entidad `User`, siguiendo el patrón **Repository**.
 * Se encarga de todas las operaciones de acceso a datos (CRUD).
 */
class UserRepositoryMongo {
  /**
   * Crea un nuevo usuario en la base de datos.
   *
   * @async
   * @param {Object} userData - Datos del usuario a crear.
   * @param {string} userData.name - Nombre del usuario.
   * @param {string} userData.email - Correo electrónico del usuario.
   * @returns {Promise<Object>} El documento del usuario creado.
   *
   * @example
   * const repo = new UserRepositoryMongo();
   * const user = await repo.create({ name: "Ana", email: "ana@mail.com" });
   */
  async create(userData) {
    const user = new UserModel(userData);
    return await user.save();
  }

  /**
   * Obtiene todos los usuarios de la base de datos.
   *
   * @async
   * @returns {Promise<Array<Object>>} Lista de usuarios.
   *
   * @example
   * const users = await repo.findAll();
   */
  async findAll() {
    return await UserModel.find();
  }

  /**
   * Busca un usuario por su ID.
   *
   * @async
   * @param {string} id - Identificador único del usuario.
   * @returns {Promise<Object|null>} El usuario encontrado o `null` si no existe.
   *
   * @example
   * const user = await repo.findById("64f7c9...");
   */
  async findById(id) {
    return await UserModel.findById(id);
  }

  /**
   * Actualiza un usuario existente.
   *
   * @async
   * @param {string} id - Identificador único del usuario a actualizar.
   * @param {Object} userData - Datos a modificar.
   * @returns {Promise<Object|null>} El usuario actualizado o `null` si no existe.
   *
   * @example
   * const updated = await repo.update("64f7c9...", { name: "Pedro" });
   */
  async update(id, userData) {
    return await UserModel.findByIdAndUpdate(id, userData, { new: true });
  }

  /**
   * Elimina un usuario por su ID.
   *
   * @async
   * @param {string} id - Identificador único del usuario a eliminar.
   * @returns {Promise<Object|null>} El usuario eliminado o `null` si no existe.
   *
   * @example
   * const deleted = await repo.delete("64f7c9...");
   */
  async delete(id) {
    return await UserModel.findByIdAndDelete(id);
  }
}

export default UserRepositoryMongo;
