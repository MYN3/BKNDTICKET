import * as dotenv from "dotenv";
dotenv.config();

export const dbConfig = {
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_PWD: process.env.DB_PWD,
    DB_NAME: process.env.DB_NAME,
    DB_PORT: process.env.DB_PORT,
};

export const apiConfig = {
  API_PORT: process.env.API_PORT,
};