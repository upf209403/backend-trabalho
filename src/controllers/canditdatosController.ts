import { Request, Response } from "express";
import { buscarTodosCandidatos, buscarCandidatoPorId, salvarCandidato, deletarCandidato, atualizarCandidato } from "../services/candidatoService";

type parametroId = { id: string };

export async function listarTodosCanditados(requisicao: Request, resposta: Response) {
    // O frontend recebe diretamente o array, inclusive [] quando o banco está vazio.
    return resposta.status(200).json(await buscarTodosCandidatos());
}

export async function listarCandidatoPorId(requisicao: Request<parametroId>, resposta: Response) {
    const candidato = await buscarCandidatoPorId(requisicao.params.id);
    if (!candidato) return resposta.status(404).json();

    return resposta.status(200).json(candidato);
}

export async function criarNovoCandidato(requisicao: Request, resposta: Response) {
    // O POST devolve uma mensagem. O React consulta a lista novamente para obter o registro com UUID.
    await salvarCandidato(requisicao.body);
    return resposta.status(201).json({ mensagem: "Candidato salvo com sucesso" });
}

export async function excluirCandidato(requisicao: Request<parametroId>, resposta: Response) {
    const candidato = await deletarCandidato(requisicao.params.id);
    if (!candidato)
        return resposta.status(404).json({ mensagem: "Erro ao excluir candidato" });

    return resposta.status(200).json({ mensagem: "Candidato excluido com sucesso" });
}

export async function alterarCandidato(requisicao: Request, resposta: Response) {
    // No PUT, o UUID e os campos editados chegam juntos no corpo JSON.
    const candidato = await atualizarCandidato(requisicao.body);
    if (!candidato) return resposta.status(404).json();

    return resposta.status(200).json({ mensagem: "Candidato atualizado com sucesso" });
}
