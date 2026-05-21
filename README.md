Markdown
# 📚 Painel de Gerenciamento de Livros

Trabalho prático desenvolvido para a disciplina de Análise e Desenvolvimento de Sistemas. O projeto consiste em uma aplicação Full Stack que integra uma API REST a uma interface reativa para o gerenciamento de uma biblioteca de livros.

## ✅ Funcionalidades Implementadas

### Backend (API REST)
- **Listagem Completa:** Endpoint para retornar todos os livros cadastrados.
- **Busca Filtrada:** Filtro por gênero através de parâmetros de busca (`query params`).
- **CRUD Completo:** Endpoints estruturados para Criação, Leitura, Atualização Integral (PUT), Atualização Parcial (PATCH) e Remoção (DELETE) de registros.
- **Tratamento de Status HTTP:** Respostas validadas com retornos apropriados (`201 Created`, `400 Bad Request`, `404 Not Found`).

### Frontend (React + Vite)
- **Componentização:** Interface dividida em componentes reutilizáveis (`LivroList`, `LivroCard`, `LivroForm`, `LivroFilter`).
- **Consumo de API:** Integração assíncrona com o backend utilizando a biblioteca Axios.
- **Persistência de Estado:** Uso de `localStorage` para reter e recuperar o último filtro aplicado pelo usuário mesmo após recarregar a página.

---

## 🔧 Tecnologias Utilizadas

- **Ambiente de Execução:** Node.js
- **Backend:** Express.js, CORS
- **Frontend:** React (Vite), Axios, HTML5, CSS3

---

## 🚀 Como Executar o Projeto

Certifique-se de ter as dependências instaladas (`npm install`). Para inicializar o Frontend e o Backend simultaneamente através do utilitário `concurrently`, execute o comando abaixo na raiz do projeto:

```bash
npm run dev-full
Após a inicialização:

O Frontend estará acessível em: http://localhost:5174 (ou http://localhost:5173)

O Backend estará rodando em: http://localhost:3001

📂 Estrutura de Arquivos
Plaintext
exercicios_react/
├── server.js                 # API Express (Backend)
├── package.json              # Configurações e dependências do projeto
├── src/
│   ├── App.jsx               # Componente principal e estado central
│   ├── App.css               # Estilização do painel
│   ├── main.jsx
│   ├── services/
│   │   └── api.js            # Cliente de integração Axios
│   └── componentes/
│       ├── LivroList.jsx     # Renderização da listagem
│       ├── LivroCard.jsx     # Card individual do livro
│       ├── LivroForm.jsx     # Formulário de cadastro/edição
│       └── LivroFilter.jsx   # Campo de filtragem por gênero
└── index.html