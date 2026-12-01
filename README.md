# Catálogo de Livros — Harry Potter

Aplicação React que consome a [PotterAPI](https://github.com/fedeperin/potterapi), lista os livros de Harry Potter (título e ano) e mostra um card com os detalhes e a capa do livro selecionado.

## Tecnologias utilizadas

- React 18
- JavaScript (ES6+) e JSX
- CSS
- Fetch API
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (já vem com o Node.js)
- Git
- Conexão com a internet (a lista vem da API)

## Como executar

```bash
git clone https://github.com/TarsilioDev/potter-books.git
cd potter-books
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite (normalmente `http://localhost:5173`).

## Funcionalidades

- Botão **Buscar Livros**: a consulta à API só acontece após o clique
- Mensagem "Carregando livros..." e botão desabilitado durante a consulta
- Mensagem de erro para falha de rede ou resposta HTTP não exitosa
- Lista com somente título e ano de publicação
- Card com título, ano, descrição, número de páginas e capa
- Alternativa quando o livro não tem capa
- Layout responsivo

## Endpoint utilizado

`GET https://potterapi-fedeperin.vercel.app/en/books`

## Estudante

Tarsilio Aureliano Soares Silva.
