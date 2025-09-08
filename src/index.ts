
import express, { Express, Request, Response } from 'express';
// import userRoutes from "./routes/user.routes";
import { apiConfig } from "./config/config";

import { sequelize } from "./config/database";
import Server from './server';

// app.use("/api/users", userRoutes);
const port = apiConfig.API_PORT;
const app: Express = express();
const server = new Server();

app.listen(port, () => {

    console.log(`[Server]: I am running at ${port}`);

});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


export default app;

