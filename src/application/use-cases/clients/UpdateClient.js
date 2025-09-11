/**
 * Caso de uso: Actualizar un clientes existente.
 *
 * Descripción:
 * Esta clase pertenece a la capa de "application/use-cases"
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es orquestar la acción de actualizar los datos
 * de un clientes, delegando la persistencia al repositorio de clientes.
 */
export default class UpdateClient {
  /**
   * Constructor de la clase UpdateClient.
   *
   * @param {Object} clientRepository - Repositorio de clientess.
   * El repositorio debe implementar un método `update(id, clientData)`.
   */
  constructor(clientRepository) {
    this.clientRepository = clientRepository;
  }

  /**
   * Ejecuta el caso de uso: actualizar los datos de un clientes.
   *
   * @async
   * @function
   * @param {Number|String} id - Identificador único del clientes a actualizar.
   * @param {Object} clientData - Datos del clientes a modificar.
   * @param {Number} [clientData.document] - Documeno del cliente.
   * @param {String} [clientData.name] - Nombre actualizado del cliente.
   * @param {Date} [clientData.birthday] - Fecha de nacimiento del cliente.
   * @param {String} [clientaData.address] - Dirección de residencia del cliente.
   * @param {Number} [clientData.phone] - Número de telefono del cliente.
   *
   * @returns {Promise<Object>} - Retorna el clientes actualizado.
   *
   * @example
   * // Ejemplo de uso en un servicio
   * const updateClient = new UpdateClient(clientRepository);
   * const updatedClient = await updateClient.execute(1, {
   *   document: 987654321,
   *   name: "Ana Gómez Actualizada",
   *   Cambios necesarios...
   * });
   * console.log(updatedClient);
   */
  async execute(id, clientData) {
    return await this.clientRepository.update(id, clientData);
  }
}
