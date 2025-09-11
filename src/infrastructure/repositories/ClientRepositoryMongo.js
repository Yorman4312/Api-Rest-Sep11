import mongoose from "mongoose";

/**
 * Esquema de cliente para MongoDB.
 *
 * Define la estructura que tendrán los documentos de cliente en la colección
 * de MongoDB. En este caso, cada cliente tiene:
 * - `document`: Documento del cliente (Number).
 * - `name`: Nombre del cliente (String).
 * - `birthday`: Fecha de nacimiento del cliente (Date).
 * - `address`: Dirección de residencia del cliente (String).
 * - `phone`: Telefono del cliente (Number).
 */
const ClientSchema = new mongoose.Schema({
  documento : Number,
  name : String,
  birthday : Date,
  address : String,
  phone : Number
});

/**
 * Modelo de cliente basado en el esquema `ClientSchema`.
 * Este modelo permite interactuar con la colección `clients`
 * en MongoDB a través de Mongoose.
 */
const ClientModel = mongoose.model("Client", ClientSchema);

/**
 * Repositorio de clientes usando MongoDB.
 *
 * Esta clase implementa los métodos de persistencia
 * para la entidad `Client`, siguiendo el patrón **Repository**.
 * Se encarga de todas las operaciones de acceso a datos (CRUD).
 */
class ClientRepositoryMongo {
  /**
   * Crea un nuevo cliente en la base de datos.
   *
   * @async
   * @param {Object} clientData - Datos del cliente a crear.
   * @param {Number} clientData.document - Documento del cliente.
   * @param {String} clientData.name - Nombre del cliente.
   * @param {Date} clientData.birthday - Fecha de nacimiento del cliente.
   * @param {String} clientData.address - Dirección de residencia del cliente.
   * @param {Number} clientData.phone - Número de telefono del cliente.
   * @returns {Promise<Object>} El documento del cliente creado.
   *
   * @example
   * const repo = new ClientRepositoryMongo();
   * const client = await repo.create({ document: 123456789, name: "Ana", birthday: "September 11, 2005 10:25_05", address: "Cr 73 #21-30", phone: 3208402954);
   */
  async create(clientData) {
    const client = new ClientModel(clientData);
    return await client.save();
  }

  /**
   * Obtiene todos los clientes de la base de datos.
   *
   * @async
   * @returns {Promise<Array<Object>>} Lista de clientes.
   *
   * @example
   * const clients = await repo.findAll();
   */
  async findAll() {
    return await ClientModel.find();
  }

  /**
   * Busca un cliente por su ID.
   *
   * @async
   * @param {String} id - Identificador único del cliente.
   * @returns {Promise<Object|null>} El cliente encontrado o `null` si no existe.
   *
   * @example
   * const client = await repo.findById("64f7c9...");
   */
  async findById(id) {
    return await ClientModel.findById(id);
  }

  /**
   * Actualiza un cliente existente.
   *
   * @async
   * @param {String} id - Identificador único del cliente a actualizar.
   * @param {Object} clientData - Datos a modificar.
   * @returns {Promise<Object|null>} El cliente actualizado o `null` si no existe.
   *
   * @example
   * const updated = await repo.update("64f7c9...", { name: "Pedro" });
   */
  async update(id, clientData) {
    return await ClientModel.findByIdAndUpdate(id, clientData, { new: true });
  }

  /**
   * Elimina un cliente por su ID.
   *
   * @async
   * @param {String} id - Identificador único del cliente a eliminar.
   * @returns {Promise<Object|null>} El cliente eliminado o `null` si no existe.
   *
   * @example
   * const deleted = await repo.delete("64f7c9...");
   */
  async delete(id) {
    return await ClientModel.findByIdAndDelete(id);
  }
}

export default ClientRepositoryMongo;