/**
 * Caso de uso: Crear un nuevo cliente.
 *
 * Descripción:
 * Esta clase pertenece a la capa de "application/use-cases"
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es orquestar la acción de crear un cliente,
 * delegando la persistencia al repositorio de clients.
 */
export default class CreateClient {
  /**
   * Constructor de la clase CreateClient.
   *
   * @param {Object} clientRepository - Repositorio de clients.
   * El repositorio debe implementar un método `create(clientData)`.
   */
  constructor(clientRepository) {
    this.clientRepository = clientRepository;
  }

  /**
   * Ejecuta el caso de uso: crear un nuevo cliente.
   *
   * @async
   * @function
   * @param {Object} clientData - Datos del cliente a crear.
   * @param {Number|String} clientData.id - Identificador único del cliente.
   * @param {Number} clientData.document - Documento del cliente.
   * @param {String} clientData.name - Nombre del cliente.
   * @param {Date} clientData.birthday - Fecha de nacimiento del cliente.
   * @param {String} clientData.address - Dirección de residencia del cliente.
   * @param {Number} clientData.phone - Número de telefono del cliente.
   *
   * @returns {Promise<Object>} - Retorna el cliente creado.
   *
   * @example
   * // Ejemplo de uso en un servicio
   * const CreateClient = new CreateClient(clientRepository);
   * const newClient = await CreateClient.execute({
   *   id: 1,
   *   document: 1234567890,
   *   name: "Ana Gómez",
   *   birthday: "January 10, 1998 13:06:10",
   *   address: "Av 80 #23 - 12",
   *   phone: 987654321
   * });
   * console.log(newClient);
   */
  async execute(clientData) {
    return await this.clientRepository.create(clientData);
  }
}
