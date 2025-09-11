/**
 * Caso de uso: Eliminar un peiddo existente.
 *
 * Esta clase forma parte de la capa de aplicación (use-cases) en una
 * arquitectura limpia (Clean Architecture). Su única responsabilidad es
 * orquestar la eliminación de un peiddo, delegando la operación de
 * persistencia al repositorio correspondiente.
 */
export default class DeleteOrder {
  /**
   * Inicializa el caso de uso con el repositorio de peiddos.
   *
   * @param {Object} orderRepository - Repositorio de peiddos que provee
   * las operaciones de acceso a datos.
   * Debe implementar un método `delete(id)` que elimine un peiddo.
   */
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  /**
   * Ejecuta la acción de eliminar un peiddo.
   *
   * @async
   * @param {String|Number} id - Identificador único del peiddo a eliminar.
   * @returns {Promise<Boolean|Object>} Resultado de la operación de eliminación.
   * Puede ser un Booleano (`true/false`) o un objeto con información
   * adicional, según la implementación del repositorio.
   *
   * @example
   * const deleteOrder = new DeleteOrder(orderRepository);
   * const result = await deleteOrder.execute(123);
   *
   * if (result) {
   *   console.log(" ✅ Peiddo eliminado correctamente ✅");
   * } else {
   *   console.log("⚠️ Peiddo no encontrado o no pudo eliminarse ⚠️");
   * }
   */
  async execute(id) {
    return await this.orderRepository.delete(id);
  }
}
