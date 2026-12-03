import { Router } from "express";
import { listarTodosCanditados, listarCandidatoPorId, alterarCandidato, criarNovoCandidato, excluirCandidato } from "../controllers/canditdatosController";

export const rota = Router();

// src/servicos/candidatoServico.ts no React consulta esta rota ao abrir a tela.
rota.get("/", listarTodosCanditados)
rota.get("/buscar-por-id/:id", listarCandidatoPorId)
// A edição envia os campos atualizados e o UUID no corpo do JSON.
rota.put("/atualizar-candidato", alterarCandidato)
// O formulário envia nome, partido, número e tipo. A API gera o UUID.
rota.post("/criar-candidato", criarNovoCandidato)
// A exclusão usa o UUID do candidato selecionado no caminho.
rota.delete("/excluirCandidato/:id",excluirCandidato )
