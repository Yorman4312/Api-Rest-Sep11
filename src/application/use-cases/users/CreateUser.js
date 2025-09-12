/**
 * Importación de "bcrypt"
 * 
 * Descripción:
 * Bcrypt es un algoritmo muy usado para encriptar contraseñas,
 * en este caso la usaremos para eso mismo por lo que debemos
 * de importarla para poder acceder a sus funciones y realizar
 * la encriptación de la contraseña.
 */
import bcrypt from "bcrypt";
import User from "../../../domain/models/User.js";

/**
 * Caso de uso: Crear un nuevo usuario.
 *
 * Descripción:
 * Esta clase pertenece a la capa de "application/use-cases"
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es orquestar la acción de crear un usuario,
 * delegando la persistencia al repositorio de usuarios.
 */
export default class CreateUser {
  /**
   * Constructor de la clase CreateUser.
   *
   * @param {Object} userRepository - Repositorio de usuarios.
   * El repositorio debe implementar un método `create(userData)`.
   */
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Ejecuta el caso de uso: crear un nuevo usuario.
   *
   * @async
   * @function
   * @param {Object} userData - Datos del usuario a crear.
   * @param {number|string} userData.id - Identificador único del usuario.
   * @param {string} userData.name - Nombre completo del usuario.
   * @param {string} userData.email - Correo electrónico del usuario.
   *
   * @returns {Promise<Object>} - Retorna el usuario creado.
   *
   * @example
   * // Ejemplo de uso en un servicio
   * const createUser = new CreateUser(userRepository);
   * const newUser = await createUser.execute({
   *   id: 1,
   *   name: "Ana Gómez",
   *   email: "ana.gomez@example.com",
   *   password: "gomez4312",
   *   role: "Asesor",
   *   status: "true"
   * });
   * console.log(newUser);
   */
  async execute(userData) {
    const salt = await bcrypt.genSalt(10); // Factor de aleatoriedad para el hash. (Función propia de Bcrypt).
    const hashedPassword = await bcrypt.hash(userData.password, salt); // Hashea la contraseña original con la encruptada. (Función propia de Bcrypt).

    userData.password = hashedPassword; // Reemplaza la contraseña original con la encriptada
    const newUser = new User(userData) // Cre una nueva instancia del modelo de usuario con los datos actualizados

    return await this.userRepository.create(newUser); // Guardar al usuario en el repositorio
  }
}
