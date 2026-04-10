# Desafio Front-end

## Descrição do Projeto

Sistema web para gestão de produtos e faturamento, desenvolvido como desafio técnico para avaliação de competências em desenvolvimento front-end. A aplicação permite o cadastro de produtos, organização por grupos/categorias, registro de vendas e acompanhamento do faturamento.

## Funcionalidades

**Gerenciamento de Produtos**
Cadastro de novos produtos com nome, grupo, preço de venda e quantidade em estoque
Edição de produtos existentes
Exclusão de produtos
Listagem com ordenação por coluna (nome, grupo, preço, quantidade)
Filtro de produtos por nome ou grupo
Paginação de resultados

**Faturamento**
Registro de novas vendas com data e itens
Seleção de produtos com quantidade e preços unitários
Cálculo automático do valor total
Visualização de detalhes de cada venda

**Tecnologias Utilizadas**
React 18 com Vite
React Router Dom para navegação
Material UI para componentes visuais
React Context API para gerenciamento de estado
Axios para integração com API
React Toastify para notificações

## Estrutura do Projeto

```
src/
  components/
    Header.jsx         - Cabeçalho com navegação
  context/
    AppContext.jsx     - Estado global da aplicação
  pages/
    Produtos.jsx      - Listagem e gerenciamento de produtos
    Faturamento.jsx   - Controle de vendas e faturamento
    Cadastro.jsx      - Formulário de cadastro/edição de produtos
  services/
    api.js            - Configuração de integração com backend
  theme.js            - Configuração de tema Material UI
  App.jsx             - Componente principal com rotas
  main.jsx            - Ponto de entrada da aplicação
```

## Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse a aplicação no navegador:
```
http://localhost:5173
```

## Scripts Disponíveis

npm run dev - Inicia o servidor de desenvolvimento
npm run build - Gera build de produção
npm run lint - Executa verificação de código
npm run preview - Visualiza build de produção

## Requisitos

Node.js 18 ou superior
npm 9 ou superior

## Observações

A aplicação consome uma API externa para persistência de dados. Certifique-se de que a API está disponível e configurada corretamente no arquivo src/services/api.js.