import { candidatoModel } from "../models/candidatoModel";
import { Candidato } from "../types/candidato";
import { randomUUID } from "node:crypto";

export async function salvar(candidato: Candidato): Promise<Candidato> {
    // O UUID é gerado na API antes da gravação. O frontend o obtém ao consultar a lista.
    candidato.id = randomUUID();
    await candidatoModel.create(candidato);
    return candidato;
}

export async function atualizar(candidato: Candidato): Promise<Candidato | null> {
    if (!candidato.id) return null;

    // O filtro usa o UUID recebido no JSON. $set atualiza os campos editáveis e preserva o UUID.
    // runValidators aplica as validações do schema aos campos atualizados.
    // returnDocument: "after" devolve o documento atualizado, ou null se o UUID não existir.
    return candidatoModel.findOneAndUpdate(
        { id: candidato.id },
        { $set: {
            nome: candidato.nome,
            partido: candidato.partido,
            numero: candidato.numero,
            tipoCandidato: candidato.tipoCandidato
        } },
        { returnDocument: "after", runValidators: true }
    ).exec();
}

export async function deletar(id: string): Promise<boolean> {
    // deletedCount indica se o UUID correspondia a um documento removido.
    const resultado = await candidatoModel.deleteOne({ id }).exec();
    return resultado.deletedCount === 1;
}

export async function buscarTodos(): Promise<Candidato[]> {
    // find sem filtro consulta todos os candidatos. exec executa a consulta.
    return candidatoModel.find().exec();
}

export async function buscarPorId(id: string): Promise<Candidato | null> {
    return candidatoModel.findOne({ id }).exec();
}
