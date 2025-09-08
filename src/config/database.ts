import { Sequelize } from 'sequelize';
import { dbConfig } from "./config";
export const sequelize = new Sequelize({
  dialect: 'mysql',
  host: dbConfig.DB_HOST,
  username: dbConfig.DB_USER,
  password: dbConfig.DB_PWD,
  database: dbConfig.DB_NAME,
  timezone: '-06:00',
  logging: false,
  pool: {
    max: 200, // Establece el tamaño máximo del pool de conexiones
    min: 0,  // Establece el tamaño mínimo del pool de conexiones
    acquire: 30000, // Tiempo máximo (en milisegundos) para adquirir una conexión antes de lanzar un error
    idle: 30000    // Tiempo máximo (en milisegundos) que una conexión puede estar inactiva en el pool antes de s>
  },

});

