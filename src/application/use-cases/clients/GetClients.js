/**
 * Caso de uso: Obtener la lista de todos los clientes.
 *
 * Esta clase pertenece a la capa de aplicación (use-cases) dentro de una
 * arquitectura limpia (Clean Architecture). Su función es orquestar la
 * acción de listar clientes, delegando la lógica de persistencia al
 * repositorio de clientes.
 */
export default class GetClients {
  /**
   * Constructor de la clase GetClients.
   *
   * @param {Object} clientRepository - Repositorio de clientes encargado de
   * acceder a la fuente de datos. Debe implementar el método `findAll()`.
   */
  constructor(clientRepository) {
    this.clientRepository = clientRepository;
  }

  /**
   * Ejecuta el caso de uso: obtener todos los clientes.
   *
   * @async
   * @returns {Promise<Array<Object>>} Una promesa que resuelve a un arreglo
   * de objetos de clientes. Si no hay clientes, retorna un arreglo vacío.
   *
   * @example
   * const getClients = new GetClients(clientRepository);
   * const clients = await getClients.execute();
   *
   * console.log("🔹 Lista de clientes:", clients);
   */
  async execute() {
    return await this.clientRepository.findAll();
  }
}
