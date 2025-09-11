/**
 * Entidad de dominio: Pedido.
 *
 * Esta clase representa el modelo de un pedido dentro de la capa de dominio
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es definir las propiedades esenciales de un pedido
 * sin importar la base de datos o el framework que se use.
 */
class Order {
    /**
     * Constructor de la clase Order.
     *
     * @param {Object} params - Parámetros de inicialización del pedido.
     * @param {string} params.name - Nombre del cliente al que se le hará el pedido.
     * @param {Number} params.phone - Número de telefono del cliente.
     * @param {Date} params.date - Fecha en la que se realizo el pedido.
     * @param {Array} params.items - Detalles el pedido (productos, cantidad y precio).
     * @param {Boolean} params.delivery - Entrega a domicilio (true or false).
     * @param {String} params.address - Dirección de domicilio.
     * @param {Number} params.total - Total del pedido.
     */
    constructor({ name, phone, date, items, delivery, address, total }) {
      this.name = name; // Asigna el nombre al cliente
      this.phone = phone; // Asigna el telefono
      this.date = date; // Asigna  la fecha del pedido
      this.items = items; // Asigna los detalles del pedido (productos, cantidad y precio)
      this.delivery = delivery; // Asigna si se va a realizar un domicilio o no
      this.address = address; // Asigna la dirección del domicilio
      this.total = total; // Total del pedido
    }
  }

  export default Order; // Exporta la clase para usarla en otras capas del proyecto  
