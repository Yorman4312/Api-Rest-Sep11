/**
 * Caso de uso: Eliminar un usuario existente.
 *
 * Esta clase forma parte de la capa de aplicación (use-cases) en una
 * arquitectura limpia (Clean Architecture). Su única responsabilidad es
 * orquestar la eliminación de un usuario, delegando la operación de
 * persistencia al repositorio correspondiente.
 */
export default class DeleteUser {
  /**
   * Inicializa el caso de uso con el repositorio de usuarios.
   *
   * @param {Object} userRepository - Repositorio de usuarios que provee
   * las operaciones de acceso a datos.
   * Debe implementar un método `delete(id)` que elimine un usuario.
   */
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Ejecuta la acción de eliminar un usuario.
   *
   * @async
   * @param {string|number} id - Identificador único del usuario a eliminar.
   * @returns {Promise<boolean|Object>} Resultado de la operación de eliminación.
   * Puede ser un booleano (`true/false`) o un objeto con información
   * adicional, según la implementación del repositorio.
   *
   * @example
   * const deleteUser = new DeleteUser(userRepository);
   * const result = await deleteUser.execute(123);
   *
   * if (result) {
   *   console.log("Usuario eliminado correctamente");
   * } else {
   *   console.log("Usuario no encontrado o no pudo eliminarse");
   * }
   */
  async execute(id) {
    return await this.userRepository.delete(id);
  }
}
