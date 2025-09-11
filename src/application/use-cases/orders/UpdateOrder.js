/**
 * Caso de uso: Actualizar un pedidos existente.
 *
 * Descripción:
 * Esta clase pertenece a la capa de "application/use-cases"
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es orquestar la acción de actualizar los datos
 * de un pedidos, delegando la persistencia al repositorio de pedidoss.
 */
export default class UpdateOrder {
  /**
   * Constructor de la clase UpdateOrder.
   *
   * @param {Object} orderRepository - Repositorio de pedidoss.
   * El repositorio debe implementar un método `update(id, orderData)`.
   */
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  /**
   * Ejecuta el caso de uso: actualizar los datos de un pedidos.
   *
   * @async
   * @function
   * @param {Number|String} id - Identificador único del pedidos a actualizar.
   * @param {Object} orderData - Datos del pedidos a modificar.
   * @param {String} [orderData.name] - Nombre actualizado del cliente.
   * @param {Number} [orderData.phone] - Número de telefono actualizado.
   * @param {Date} [orderData.date] - Fecha del pedido actualizado.
   * @param {Array} [orderData.items] - Detalles del pedido actualizado.
   * @param {Boolean} [orderData.delivery] - Estado de domicilio actualizado. (True or false)
   * @param {String} [orderData.address] - Dirección de domicilio actualizado.
   * @param {Number} [orderData.total] - Total del pedido actualizado.
   *
   * @returns {Promise<Object>} - Retorna el pedidos actualizado.
   *
   * @example
   * // Ejemplo de uso en un servicio
   * const updateOrder = new UpdateOrder(orderRepository);
   * const updatedOrder = await updateOrder.execute(1, {
   *   name: "Ana Gómez Actualizada",
   *   phone: 3233155512,
   *   Cambios necesarios...
   * });
   * console.log(updatedOrder);
   */
  async execute(id, orderData) {
    return await this.orderRepository.update(id, orderData);
  }
}
