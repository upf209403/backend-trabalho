import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { rota } from './routes/rotas';
import { documentacao } from './documentacao/swagger';

export const app = express();

// Lê o JSON que o Axios envia no cadastro e na edição e disponibiliza em requisicao.body.
app.use(express.json());
app.get("/documentacao.json", (_requisicao, resposta) => {
    return resposta.json(documentacao);
});
app.use('/documentacao', swaggerUi.serve, swaggerUi.setup(documentacao));
// O proxy do Vite retira /api e encaminha as chamadas para estas rotas na raiz.
app.use(rota);
