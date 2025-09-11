/**
 * Caso de uso: Obtener un pedido por su ID.
 *
 * Esta clase pertenece a la capa de aplicación (use-cases) en una
 * arquitectura limpia (Clean Architecture). Su responsabilidad es
 * orquestar la búsqueda de un pedido en el repositorio, delegando
 * la lógica de persistencia a la capa de infraestructura.
 */
export default class GetUserById {
  /**
   * Constructor de la clase GetUserById.
   *
   * @param {Object} orderRepository - Repositorio de pedidos encargado
   * de la comunicación con la base de datos. Debe implementar el
   * método `findById(id)`.
   */
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  /**
   * Ejecuta el caso de uso: buscar un pedido por su identificador único.
   *
   * @async
   * @param {String|Number} id - Identificador único del pedido.
   * @returns {Promise<Object|null>} El objeto del pedido si existe,
   * o `null` si no se encuentra en el repositorio.
   *
   * @example
   * const getOrderById = new GetOrderById(orderRepository);
   * const order = await getOrderById.execute(123);
   *
   * if (order) {
   *   console.log("✅ Pedido encontrado:", user);
   * } else {
   *   console.log("❌ Pedido no existe en la base de datos ❌");
   * }
   */
  async execute(id) {
    return await this.orderRepository.findById(id);
  }
}