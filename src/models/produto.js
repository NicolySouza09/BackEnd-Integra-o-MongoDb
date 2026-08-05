import mongoose from "mongoose";

const produtoSchema = new mongoose.Schema({

    nome_produto: String,
    valor: Number

});

export default mongoose.model("Produto", produtoSchema, "Produtos");