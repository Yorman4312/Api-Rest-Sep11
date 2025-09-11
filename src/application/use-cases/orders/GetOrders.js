/**
 * Caso de uso: Obtener la lista de todos los pedidos.
 *
 * Esta clase pertenece a la capa de aplicación (use-cases) dentro de una
 * arquitectura limpia (Clean Architecture). Su función es orquestar la
 * acción de listar pedidos, delegando la lógica de persistencia al
 * repositorio de pedidos.
 */
export default class GetOrders {
  /**
   * Constructor de la clase GetOrders.
   *
   * @param {Object} orderRepository - Repositorio de pedidos encargado de
   * acceder a la fuente de datos. Debe implementar el método `findAll()`.
   */
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  /**
   * Ejecuta el caso de uso: obtener todos los pedidos.
   *
   * @async
   * @returns {Promise<Array<Object>>} Una promesa que resuelve a un arreglo
   * de objetos de pedidos. Si no hay pedidos, retorna un arreglo vacío.
   *
   * @example
   * const getOrders = new GetOrders(orderRepository);
   * const orders = await getOrders.execute();
   *
   * console.log("🔹 Lista de pedidos:", orders);
   */
  async execute() {
    return await this.orderRepository.findAll();
  }
}
