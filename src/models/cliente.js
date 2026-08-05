import mongoose from "mongoose";

const clienteSchema = new mongoose.Schema({

    nome: String,
    cpf: String,
    email: String

});

export default mongoose.model("Cliente", clienteSchema, "Clientes");