# Painel de Clientes e Produtos (Frontend)

Front-end simples em React + Vite para consumir o backend Node/Express/MongoDB
que você já tem (rotas `/clientes` e `/produtos`).

## Estrutura

```
src/
  api.js                     -> instância do axios apontando para o backend
  components/
    Button/                  -> botão reutilizável (primary/danger/ghost)
    Navbar/                  -> menu lateral (Clientes / Produtos)
    ClienteForm/              -> formulário de cadastro/edição de cliente
    ClienteList/              -> tabela de clientes com editar/excluir
    ProdutoForm/               -> formulário de cadastro/edição de produto
    ProdutoList/               -> tabela de produtos com editar/excluir
  pages/
    Clientes/                -> página que junta ClienteForm + ClienteList
    Produtos/                 -> página que junta ProdutoForm + ProdutoList
  App.tsx                     -> rotas (react-router-dom)
  main.tsx                    -> ponto de entrada
  global.css                  -> estilos base (tema escuro simples)
```

Segui a mesma ideia de separação em `components/NomeDoComponente/Componente.tsx`
+ `Componente.module.css` que aparece no seu print. Os componentes
`CTA`, `Footer`, `Hero`, `HowItWorks`, `Stats`, `img` e `icons.tsx` do print
são de uma landing page e não se aplicam a um painel de CRUD — por isso não
foram recriados aqui; se quiser, dá pra usar essa mesma estrutura depois para
uma página inicial.

## Como rodar

```bash
npm install
cp .env.example .env   # ajuste VITE_API_URL se seu backend não estiver em localhost:3000
npm run dev
```

A aplicação abre em `http://localhost:5173`.

## ⚠️ Importante: habilite CORS no backend

Seu `server.js` ainda não tem CORS habilitado. Como o front (porta 5173) e o
back (porta 3000) rodam em origens diferentes, o navegador vai bloquear as
requisições até você adicionar isso no backend:

```bash
npm install cors
```

```js
// server.js
import cors from "cors";
// ...
app.use(cors());
app.use(express.json());
```

Sem isso, as chamadas de GET/POST/PUT/DELETE feitas pelo front vão falhar
com erro de CORS no console do navegador.

## Observações sobre a API

- `PUT` e `DELETE` de clientes usam o campo `cpf` no corpo da requisição para
  localizar o registro (é por isso que o campo CPF fica bloqueado ao editar).
- `PUT` e `DELETE` de produtos usam o campo `nome_produto` da mesma forma.
- Os erros retornados pelo backend (`mensagem`) são exibidos na tela.
