import mongoose from "mongoose";

/**
 * Esquema de pedido para MongoDB.
 *
 * Define la estructura que tendrán los documentos de pedido en la colección
 * de MongoDB. En este caso, cada pedido tiene:
 * - `name`: Nombre del cliente (String).
 * - `phone` : Número de telefono del cliente (Number).
 * - `date` : Fecha del pedido (Date).
 * - `items` : Detalles del pedido (Array).
 * - `delivery` : Entrega a domicilio | True or false (Boolean).
 * - `address` : Dirección de domicilio (String).
 * - `total` : Total del pedido (Number).
 */
const OrderSchema = new mongoose.Schema({
  name : String,
  phone : Number,
  date : Date,
  items : Array,
  delivery : Boolean,
  address : String,
  total : Number,
});

/**
 * Modelo de pedido basado en el esquema `OrderSchema`.
 * Este modelo permite interactuar con la colección `orders`
 * en MongoDB a través de Mongoose.
 */
const OrderModel = mongoose.model("Order", OrderSchema);

/**
 * Repositorio de pedidos usando MongoDB.
 *
 * Esta clase implementa los métodos de persistencia
 * para la entidad `Order`, siguiendo el patrón **Repository**.
 * Se encarga de todas las operaciones de acceso a datos (CRUD).
 */
class OrderRepositoryMongo {
  /**
   * Crea un nuevo pedido en la base de datos.
   *
   * @async
   * @param {Object} orderData - Datos del pedido a crear.
   * @param {String} orderData.name - Nombre del cliente.
   * @param {Number} orderData.phone - Número de telefono.
   * @param {Date} orderData.date - Fecha del pedido.
   * @param {Array} orderData.items - Detalles del pedido.
   * @param {Boolean} orderData.delivery - Entrega a domicilio.
   * @param {String} orderData.address - Dirección de domicilio.
   * @param {Number} orderData.total - Total del pedido.
   * @returns {Promise<Object>} El documento del pedido creado.
   *
   * @example
   * const repo = new OrderRepositoryMongo();
   * const order = await repo.create({ name: "Ana", phone: 3208402954, date: new Date(), items: ["CocaCola" 5, 3500], delivery: true, address: "Cra 73 #21-30", total: (items[1] * items[2]) + 3000});
   */
  async create(orderData) {
    const order = new OrderModel(orderData);
    return await order.save();
  }

  /**
   * Obtiene todos los pedidos de la base de datos.
   *
   * @async
   * @returns {Promise<Array<Object>>} Lista de pedidos.
   *
   * @example
   * const orders = await repo.findAll();
   */
  async findAll() {
    return await OrderModel.find();
  }

  /**
   * Busca un pedido por su ID.
   *
   * @async
   * @param {String} id - Identificador único del pedido.
   * @returns {Promise<Object|null>} El pedido encontrado o `null` si no existe.
   *
   * @example
   * const order = await repo.findById("64f7c9...");
   */
  async findById(id) {
    return await OrderModel.findById(id);
  }

  /**
   * Actualiza un pedido existente.
   *
   * @async
   * @param {String} id - Identificador único del pedido a actualizar.
   * @param {Object} orderData - Datos a modificar.
   * @returns {Promise<Object|null>} El pedido actualizado o `null` si no existe.
   *
   * @example
   * const updated = await repo.update("64f7c9...", { name: "Pedro" });
   */
  async update(id, orderData) {
    return await OrderModel.findByIdAndUpdate(id, orderData, { new: true });
  }

  /**
   * Elimina un pedido por su ID.
   *
   * @async
   * @param {String} id - Identificador único del pedido a eliminar.
   * @returns {Promise<Object|null>} El pedido eliminado o `null` si no existe.
   *
   * @example
   * const deleted = await repo.delete("64f7c9...");
   */
  async delete(id) {
    return await OrderModel.findByIdAndDelete(id);
  }
}

export default OrderRepositoryMongo;
