# Urna — backend completo

Backend do Prático 2 com Express, TypeScript, MongoDB, Mongoose e Swagger. Este pacote reúne a implementação das Aulas 2 e 3 e não exige copiar código dos tutoriais.

## Preparar e executar

Tenha Node.js 22.13 ou superior e Docker com o plugin Compose (ou Docker Desktop com containers Linux), iniciado no computador. Use uma versão do Compose que ofereça `up --wait`.

Extraia o ZIP, abra um terminal dentro da pasta `projeto_urna` (ao lado de `package.json`) e execute separadamente:

```bash
npm ci
npm run iniciar
```

`npm ci` instala as versões registradas em `package-lock.json`. `iniciar` executa o MongoDB, aguarda o teste de saúde do banco e inicia a API com recarga ao salvar os arquivos. Na primeira execução, o Docker baixa a imagem e o npm baixa as dependências; tenha acesso à internet.

Abra **http://localhost:3000/documentacao** no navegador para cadastrar, consultar, editar e excluir. O contrato OpenAPI também está em **http://localhost:3000/documentacao.json**. A API usa `http://localhost:3000/`.

O MongoDB usa a porta local 27017 e conserva os dados no volume `dados_mongodb`. Não é necessário configurar `.env` ou credenciais para esta prática local. Execute um projeto por vez: ambos usam as portas 3000 e 27017. Para trocar de projeto, encerre a API com `Ctrl+C` e execute `npm run banco:parar` na pasta do projeto que está saindo.

## Encerrar e retomar

Encerre a API com `Ctrl+C`. Para parar o banco:

```bash
npm run banco:parar
```

Para retomar, execute `npm run iniciar`. Mantenha a mesma pasta do projeto e o volume para recuperar os dados.

## Compilar

```bash
npm run build
npm start
```

Para usar `npm start`, o banco precisa estar iniciado. `npm run iniciar` é o caminho de desenvolvimento que prepara banco e API juntos.

## Conferir no Swagger

Expanda POST `/criar-candidato`, clique em **Try it out**, use o corpo JSON de exemplo e clique em **Execute**. Confira 201 com a mensagem. Execute GET `/` e copie o `id` do candidato. Use esse UUID no caminho da consulta e exclusão. No PUT `/atualizar-candidato`, o UUID pertence ao corpo JSON junto dos demais campos. Editar ou excluir um identificador inexistente retorna 404.

## Acompanhar o código da integração

1. Abra `src/servidor.ts` para ver a ordem de inicialização. A função em `src/configurations/banco.ts` conecta o Mongoose ao MongoDB disponibilizado pelo Docker Compose.
2. Escolha uma operação em `src/routes/`. A rota indica qual função em `src/controllers/` recebe os dados do frontend e devolve a resposta HTTP.
3. Siga a chamada do controller até `src/services/` e depois até `src/repository/candidadoRepository.ts`. Nesse arquivo você encontra a consulta ou alteração feita no banco.
4. Abra `src/models/candidatoModel.ts` para comparar os campos do schema com o JSON que o frontend envia e recebe.
