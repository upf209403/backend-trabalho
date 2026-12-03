export const documentacao = {
  openapi: '3.0.3',
  info: {
    title: 'API de candidatos — Urna',
    version: '1.0.0',
  },
  servers: [{ url: 'http://localhost:3000' }],
  paths: {
    '/': {
      get: {
        summary: 'Listar candidatos',
        responses: {
          '200': {
            description: 'Lista de candidatos',
            content: {
              'application/json': {
                example: [
                  {
                    id: '01d0616c-fb3b-46d3-a30b-b8e296447ebc',
                    nome: 'Ana Silva',
                    partido: 'Partido Exemplo',
                    numero: 12345,
                    tipoCandidato: 'VEREADOR',
                  },
                ],
              },
            },
          },
        },
      },
    },
    '/buscar-por-id/{id}': {
      get: {
        summary: 'Buscar candidato pelo id',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          '200': {
            description: 'Candidato encontrado',
            content: {
              'application/json': {
                example: {
                  id: '01d0616c-fb3b-46d3-a30b-b8e296447ebc',
                  nome: 'Ana Silva',
                  partido: 'Partido Exemplo',
                  numero: 12345,
                  tipoCandidato: 'VEREADOR',
                },
              },
            },
          },
          '404': { description: 'Candidato não encontrado. Sem corpo.' },
        },
      },
    },
    '/criar-candidato': {
      post: {
        summary: 'Cadastrar candidato',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              example: {
                nome: 'Ana Silva',
                partido: 'Partido Exemplo',
                numero: 12345,
                tipoCandidato: 'VEREADOR',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Cadastro concluído',
            content: {
              'application/json': {
                example: { mensagem: 'Candidato salvo com sucesso' },
              },
            },
          },
        },
      },
    },
    '/atualizar-candidato': {
      put: {
        summary: 'Atualizar candidato',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              example: {
                id: '01d0616c-fb3b-46d3-a30b-b8e296447ebc',
                nome: 'Ana Silva atualizada',
                partido: 'Partido Exemplo',
                numero: 12345,
                tipoCandidato: 'VEREADOR',
              },
            },
          },
        },
        responses: {
          '404': { description: 'Candidato não encontrado ou id ausente. Sem corpo.' },
          '200': {
            description: 'Mensagem de atualização',
            content: {
              'application/json': {
                example: { mensagem: 'Candidato atualizado com sucesso' },
              },
            },
          },
        },
      },
    },
    '/excluirCandidato/{id}': {
      delete: {
        summary: 'Excluir candidato',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          '200': {
            description: 'Mensagem de exclusão',
            content: {
              'application/json': {
                example: { mensagem: 'Candidato excluido com sucesso' },
              },
            },
          },
          '404': {
            description: 'Nenhum candidato corresponde ao id informado',
            content: {
              'application/json': {
                example: { mensagem: 'Erro ao excluir candidato' },
              },
            },
          },
        },
      },
    },
  },
};
