/**
 * Caso de uso: Eliminar un cliente existente.
 *
 * Esta clase forma parte de la capa de aplicación (use-cases) en una
 * arquitectura limpia (Clean Architecture). Su única responsabilidad es
 * orquestar la eliminación de un cliente, delegando la operación de
 * persistencia al repositorio correspondiente.
 */
export default class DeleteClient {
  /**
   * Inicializa el caso de uso con el repositorio de clientes.
   *
   * @param {Object} clientRepository - Repositorio de clientes que provee
   * las operaciones de acceso a datos.
   * Debe implementar un método `delete(id)` que elimine un cliente.
   */
  constructor(clientRepository) {
    this.clientRepository = clientRepository;
  }

  /**
   * Ejecuta la acción de eliminar un cliente.
   *
   * @async
   * @param {String|Number} id - Identificador único del cliente a eliminar.
   * @returns {Promise<Boolean|Object>} Resultado de la operación de eliminación.
   * Puede ser un Booleano (`true/false`) o un objeto con información
   * adicional, según la implementación del repositorio.
   *
   * @example
   * const deleteClient = new DeleteClient(clientRepository);
   * const result = await deleteClient.execute(123);
   *
   * if (result) {
   *   console.log(" ✅ cliente eliminado correctamente ✅");
   * } else {
   *   console.log("⚠️ cliente no encontrado o no pudo eliminarse ⚠️");
   * }
   */
  async execute(id) {
    return await this.clientRepository.delete(id);
  }
}
