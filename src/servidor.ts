import mongoose from "mongoose";
import { app } from "./app";
import { conectarBanco } from "./configurations/banco";

async function iniciarServidor() {
    // Aguarda a conexão com o MongoDB antes de aceitar requisições HTTP.
    await conectarBanco();
    app.listen(3000, () => {
        console.log("iniciando o servidor em http://localhost:3000");
    });
}

iniciarServidor().catch(async (erro) => {
    console.error("Não foi possível iniciar a aplicação", erro);
    await mongoose.disconnect();
    process.exitCode = 1;
});
