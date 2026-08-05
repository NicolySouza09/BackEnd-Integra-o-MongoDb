import mongoose from "mongoose";

async function conectarBanco() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB conectado!");

    } catch (erro) {

        console.log("Erro ao conectar");
        console.log(erro);

    }

}

export default conectarBanco;