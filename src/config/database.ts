import { Sequelize } from "sequelize";
import {env} from './env.ts';
import {logger} from './logger.ts';


export const sequelize = new Sequelize({
    dialect: 'mysql',
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    username: env.DB_USER,
    password: env.DB_PASS,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    logging: (msg) => logger.debug(msg)
});


let isConnected = false;

export async function connectDatabase(): Promise<void> {
  if (isConnected) return;

  try {
    await sequelize.authenticate();
    logger.info('Conexión a MySQL exitosa');
    isConnected = true;
  } catch (error) {
    logger.error(`Error al conectar la base de datos ${error}`);
  }
}

