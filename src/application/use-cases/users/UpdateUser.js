import bcrypt from "bcrypt";
import User from "../../../domain/models/User.js";

/**
 * Caso de uso: Actualizar un usuario existente.
 *
 * Descripción:
 * Esta clase pertenece a la capa de "application/use-cases"
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es orquestar la acción de actualizar los datos
 * de un usuario, delegando la persistencia al repositorio de usuarios.
 */
export default class UpdateUser {
  /**
   * Constructor de la clase UpdateUser.
   *
   * @param {Object} userRepository - Repositorio de usuarios.
   * El repositorio debe implementar un método `update(id, userData)`.
   */
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Ejecuta el caso de uso: actualizar los datos de un usuario.
   *
   * @async
   * @function
   * @param {number|string} id - Identificador único del usuario a actualizar.
   * @param {Object} userData - Datos del usuario a modificar.
   * @param {string} [userData.name] - Nombre actualizado del usuario.
   * @param {string} [userData.email] - Correo electrónico actualizado.
   *
   * @returns {Promise<Object>} - Retorna el usuario actualizado.
   *
   * @example
   * // Ejemplo de uso en un servicio
   * const updateUser = new UpdateUser(userRepository);
   * const updatedUser = await updateUser.execute(1, {
   *   name: "Ana Gómez Actualizada",
   *   email: "ana.new@example.com"
   * });
   * console.log(updatedUser);
   */
  async execute(id, userData) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    userData.password = hashedPassword;

    const newUser = new User(userData)

    return this.userRepository.update(id, newUser);
  }
}
