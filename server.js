import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import conectarBanco from "./src/database.js";

import clienteRoutes from "./route/cliente.route.js";
import produtoRoutes from "./route/produto.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());


conectarBanco();    

app.use("/clientes", clienteRoutes);
app.use("/produtos", produtoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}!`);
});