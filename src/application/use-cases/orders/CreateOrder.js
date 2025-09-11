/**
 * Caso de uso: Crear un nuevo pedido.
 *
 * Descripción:
 * Esta clase pertenece a la capa de "application/use-cases"
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es orquestar la acción de crear un pedido,
 * delegando la persistencia al repositorio de orders.
 */
export default class CreateOrder {
  /**
   * Constructor de la clase CreateOrder.
   *
   * @param {Object} orderRepository - Repositorio de orders.
   * El repositorio debe implementar un método `create(orderData)`.
   */
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  /**
   * Ejecuta el caso de uso: crear un nuevo pedido.
   *
   * @async
   * @function
   * @param {Object} orderData - Datos del pedido a crear.
   * @param {Number|String} orderData.id - Identificador único del pedido.
   * @param {String} orderData.name - Nombre del cliente.
   * @param {Number} orderData.phone - Número de telefono.
   * @param {Date} orderData.date - Fecha del pedido.
   * @param {Array} orderData.items - Detalles del pedido.
   * @param {Boolean} orderData.delivery - Entrega a domicilio (True or false).
   * @param {String} orderData.address - Dirección de domicilio.
   * @param {Number} orderData.total - Total del pedido
   *
   * @returns {Promise<Object>} - Retorna el pedido creado.
   *
   * @example
   * // Ejemplo de uso en un servicio
   * const createOrder = new CreateOrder(orderRepository);
   * const newOrder = await createOrder.execute({
   *   id: 1,
   *   name: "Ana Gómez",
   *   phone: 3208402954,
   *   date: new Date(),
   *   items: ["CocaCola", 10, 3500],
   *   delivery: true,
   *   address: "Cra 73 #21-30",
   *   total: (items[1] * items[2]) + Domicilio
   * });
   * console.log(newOrder);
   */
  async execute(orderData) {
    return await this.orderRepository.create(orderData);
  }
}
