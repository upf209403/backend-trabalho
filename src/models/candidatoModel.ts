import { model, Schema } from "mongoose";
import { Candidato } from "../types/candidato";

// O schema mapeia os campos do candidato para o documento gravado no MongoDB.
const candidatoSchema = new Schema<Candidato>(
    {
        // O UUID acompanha o candidato na listagem e identifica o registro nas alterações.
        id:{type:String, required:true, unique:true},
        nome:{type:String, required:true},
        partido:{type:String, required:true},
        // O formulário converte o número digitado antes de enviar o JSON.
        numero:{type:Number, required:true},
        tipoCandidato:{type:String, required:true},
    }
);

// O repository usa este model para consultar e gravar os candidatos.
export const candidatoModel = model<Candidato>('candidato',candidatoSchema )
