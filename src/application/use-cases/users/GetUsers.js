/**
 * Caso de uso: Obtener la lista de todos los usuarios.
 *
 * Esta clase pertenece a la capa de aplicación (use-cases) dentro de una
 * arquitectura limpia (Clean Architecture). Su función es orquestar la
 * acción de listar usuarios, delegando la lógica de persistencia al
 * repositorio de usuarios.
 */
export default class GetUsers {
  /**
   * Constructor de la clase GetUsers.
   *
   * @param {Object} userRepository - Repositorio de usuarios encargado de
   * acceder a la fuente de datos. Debe implementar el método `findAll()`.
   */
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Ejecuta el caso de uso: obtener todos los usuarios.
   *
   * @async
   * @returns {Promise<Array<Object>>} Una promesa que resuelve a un arreglo
   * de objetos de usuarios. Si no hay usuarios, retorna un arreglo vacío.
   *
   * @example
   * const getUsers = new GetUsers(userRepository);
   * const users = await getUsers.execute();
   *
   * console.log("Lista de usuarios:", users);
   */
  async execute() {
    return await this.userRepository.findAll();
  }
}
