import { sequelize } from "./config/database";

export default class Server {
    constructor() {
        this.dbConnection();
    }

    async dbConnection() {
        try {
            await sequelize.authenticate().then(() => {
                console.log("Database online");
            });
        } catch (error) {
            throw new Error("Error de conexion: " + error);
        }
    }
}
