import mongoose from "mongoose";

export async function conectarBanco() {
    // O Compose disponibiliza o MongoDB na porta 27017 da máquina.
    // O último trecho da URL seleciona o banco usado pelos models deste projeto.
    await mongoose.connect("mongodb://127.0.0.1:27017/urna_aula", {
        // Se o MongoDB estiver indisponível, a tentativa de conexão falha em até cinco segundos.
        serverSelectionTimeoutMS: 5000
    });
}
