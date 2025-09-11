/**
 * Entidad de dominio: Usuario.
 *
 * Esta clase representa el modelo de un usuario dentro de la capa de dominio
 * en una arquitectura limpia (Clean Architecture).
 *
 * Su responsabilidad es definir las propiedades esenciales de un usuario
 * sin importar la base de datos o el framework que se use.
 */
class User {
    /**
     * Constructor de la clase User.
     *
     * @param {Object} params - Parámetros de inicialización del usuario.
     * @param {String|Number} params.id - Identificador único del usuario.
     * @param {String} params.name - Nombre del usuario.
     * @param {String} params.email - Correo electrónico del usuario.
     * @param {String} params.password - Contraseña del usuario.
     * @param {String} params.role - Rol de el usuario.
     * @param {Boolean} params.status - Estdo del usuario.
     */
    constructor({ id, name, email, password, role, status }) {
      this.id = id;     // Asigna el identificador único al objeto creado
      this.name = name; // Asigna el nombre al objeto
      this.email = email; // Asigna el correo electrónico
      this.password = password; // Asigna una contraseña
      this.role = role; // Asigna un rol (Admin, Asesor)
      this.status = status; // Asigna un estado (True or False)
    }
  }

  export default User; // Exporta la clase para usarla en otras capas del proyecto  
