/**
 * Entidad de dominio: Cliente.
 *
 * Esta clase representa el modelo de un cliente dentro de la capa de dominio
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es definir las propiedades esenciales de un cliente
 * sin importar la base de datos o el framework que se use.
 */
class Client {
    /**
     * Constructor de la clase Client.
     *
     * @param {Object} params - Parámetros de inicialización del cliente.
     * @param {Number} params.document - Documento del cliente.
     * @param {String} params.name - Nombre completo del cliente.
     * @param {Date} params.birthday - Fecha de nacimiento del cliente.
     * @param {String} params.address - Dirección de residencia del cliente.
     * @param {Number} params.phone - Número de celular del cliente.
     */
    constructor({ document, name, birthday, address, phone }) {
      this.document = document; // Asigna el documento al cliente.
      this.name = name; // Asigna el nombre al cliente.
      this.birthday = birthday; // Asigna la fecha de nacimiento del cliente.
      this.address = address; // Asigna la dirección de residencia del cliente.
      this.phone = phone; // Asigna el número de telefono del cliente.
    }
  }

  export default Client; // Exporta la clase para usarla en otras capas del proyecto.  
