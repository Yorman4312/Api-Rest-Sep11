/**
 * Caso de uso: Obtener un usuario por su ID.
 *
 * Esta clase pertenece a la capa de aplicación (use-cases) en una
 * arquitectura limpia (Clean Architecture). Su responsabilidad es
 * orquestar la búsqueda de un usuario en el repositorio, delegando
 * la lógica de persistencia a la capa de infraestructura.
 */
export default class GetUserById {
  /**
   * Constructor de la clase GetUserById.
   *
   * @param {Object} userRepository - Repositorio de usuarios encargado
   * de la comunicación con la base de datos. Debe implementar el
   * método `findById(id)`.
   */
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Ejecuta el caso de uso: buscar un usuario por su identificador único.
   *
   * @async
   * @param {string|number} id - Identificador único del usuario.
   * @returns {Promise<Object|null>} El objeto del usuario si existe,
   * o `null` si no se encuentra en el repositorio.
   *
   * @example
   * const getUserById = new GetUserById(userRepository);
   * const user = await getUserById.execute(123);
   *
   * if (user) {
   *   console.log("Usuario encontrado:", user);
   * } else {
   *   console.log("Usuario no existe en la base de datos");
   * }
   */
  async execute(id) {
    return await this.userRepository.findById(id);
  }
}