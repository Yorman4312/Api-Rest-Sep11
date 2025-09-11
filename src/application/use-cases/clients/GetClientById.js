/**
 * Caso de uso: Obtener un cliente por su ID.
 *
 * Esta clase pertenece a la capa de aplicación (use-cases) en una
 * arquitectura limpia (Clean Architecture). Su responsabilidad es
 * orquestar la búsqueda de un cliente en el repositorio, delegando
 * la lógica de persistencia a la capa de infraestructura.
 */
export default class GetClientById {
  /**
   * Constructor de la clase GetClientById.
   *
   * @param {Object} clientRepository - Repositorio de clientes encargado
   * de la comunicación con la base de datos. Debe implementar el
   * método `findById(id)`.
   */
  constructor(clientRepository) {
    this.clientRepository = clientRepository;
  }

  /**
   * Ejecuta el caso de uso: buscar un cliente por su identificador único.
   *
   * @async
   * @param {String|Number} id - Identificador único del cliente.
   * @returns {Promise<Object|null>} El objeto del cliente si existe,
   * o `null` si no se encuentra en el repositorio.
   *
   * @example
   * const getClientById = new GetClientById(clientRepository);
   * const client = await getClientById.execute(123);
   *
   * if (client) {
   *   console.log("✅ cliente encontrado:", user);
   * } else {
   *   console.log("❌ cliente no existe en la base de datos ❌");
   * }
   */
  async execute(id) {
    return await this.clientRepository.findById(id);
  }
}