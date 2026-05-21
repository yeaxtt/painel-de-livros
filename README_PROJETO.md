# 🎓 Projeto Finalizado: API REST de Livros + Frontend React

## ✅ O Que Foi Implementado

### 🔙 Backend - API Express (server.js)

Uma API REST completa para gerenciar livros com os seguintes endpoints:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/livros` | Lista todos os livros (com filtro por query params) |
| GET | `/livros/:id` | Obtém um livro específico |
| POST | `/livros` | Cria um novo livro |
| PUT | `/livros/:id` | Atualiza um livro integralmente |
| PATCH | `/livros/:id` | Atualiza um livro parcialmente |
| DELETE | `/livros/:id` | Remove um livro |

**Validações:**
- Todos os campos obrigatórios (Título, Autor, Ano, Gênero)
- Retorna 400 Bad Request para dados inválidos
- Retorna 404 Not Found para livros inexistentes
- Retorna 201 Created ao criar novo livro

### 📱 Frontend - React + Vite (src/)

Aplicação completa com:

- **LivroList.jsx** - Listagem de livros com estado reativo
- **LivroCard.jsx** - Card individual de cada livro
- **LivroForm.jsx** - Formulário de cadastro e edição
- **LivroFilter.jsx** - Filtro por gênero
- **App.jsx** - Gerenciamento de estado central
- **services/api.js** - Cliente Axios para comunicação com backend

**Funcionalidades:**
- ✅ Listar livros (GET /livros)
- ✅ Criar livro (POST /livros)
- ✅ Editar livro (PUT /livros/:id)
- ✅ Deletar livro (DELETE /livros/:id)
- ✅ Filtro por gênero (GET /livros?genero=Valor)
- ✅ Persistência do filtro em localStorage
- ✅ Filtro aplicado ao carregar a página

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado
- Dependências instaladas (`npm install` já foi executado)

### Terminal 1 - Backend
```bash
cd c:\Users\User\Desktop\Faculdade\exercicios_react\exercicios_react
npm run server
```
O servidor estará em: **http://localhost:3001**

### Terminal 2 - Frontend (em outro terminal)
```bash
cd c:\Users\User\Desktop\Faculdade\exercicios_react\exercicios_react
npm run dev
```
A aplicação estará em: **http://localhost:5173**

### OU Tudo Junto (requer concurrently)
```bash
npm run dev-full
```

## 📝 Exemplos de Uso

### Listar todos os livros
```bash
curl http://localhost:3001/livros
```

### Filtrar por gênero
```bash
curl "http://localhost:3001/livros?genero=Fantasia"
```

### Criar novo livro
```bash
curl -X POST http://localhost:3001/livros \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Dom Casmurro",
    "autor": "Machado de Assis",
    "ano": 1899,
    "genero": "Romance"
  }'
```

### Editar livro
```bash
curl -X PUT http://localhost:3001/livros/1 \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "O Cortiço",
    "autor": "Aluísio de Azevedo",
    "ano": 1890,
    "genero": "Romance"
  }'
```

### Deletar livro
```bash
curl -X DELETE http://localhost:3001/livros/1
```

## 📂 Estrutura de Arquivos

```
exercicios_react/
├── server.js                 # ⭐ API Express
├── test-api.js               # Script para testar endpoints
├── EXECUTAR.md               # Instruções detalhadas
├── package.json              # ⭐ Atualizado com Express, CORS
├── src/
│   ├── App.jsx               # Componente principal
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│   ├── services/
│   │   └── api.js            # ⭐ Cliente Axios (atualizado)
│   ├── componentes/
│   │   ├── LivroList.jsx
│   │   ├── LivroCard.jsx
│   │   ├── LivroForm.jsx
│   │   └── LivroFilter.jsx
│   └── assets/
├── public/
├── vite.config.js
└── index.html
```

## 🔧 Tecnologias Utilizadas

**Backend:**
- Express.js 4.21.1
- CORS 2.8.5
- Node.js (ES Modules)

**Frontend:**
- React 19.2.6
- Vite 8.0.12
- Axios 1.16.1
- localStorage (nativo do navegador)

## ⚡ Pontos Importantes

1. **Ordem de Execução**: SEMPRE inicie o backend ANTES do frontend
2. **Porta do Backend**: 3001 (pode ser alterada em server.js)
3. **Porta do Frontend**: 5173 (padrão do Vite)
4. **Dados em Memória**: São perdidos ao reiniciar o servidor
5. **CORS**: Configurado apenas para localhost:5173
6. **localStorage**: Persiste o último filtro utilizado

## 🐛 Troubleshooting

**Erro: "ECONNREFUSED"**
- Verifique se o servidor está rodando em http://localhost:3001

**Erro: "CORS error"**
- Certifique-se que está acessando de http://localhost:5173

**Porta já em uso**
- Altere `const PORT = 3001;` em server.js ou feche o processo

**Módulo não encontrado**
- Execute `npm install` novamente

## 📚 Requisitos do Professor - Atendidos ✅

- [x] API REST com CRUD de livros
- [x] Frontend React com Vite
- [x] Comunicação via Axios
- [x] Filtro por gênero com query params
- [x] localStorage persistindo filtro
- [x] Recuperação de filtro ao recarregar página
- [x] Validação de formulário
- [x] Tratamento de erros HTTP
- [x] Componentes React reutilizáveis
- [x] Hooks: useState, useEffect

## 🎯 Próximos Passos (Opcional)

1. **Banco de Dados**: Substituir dados em memória por PostgreSQL/MongoDB
2. **Autenticação**: Adicionar login com JWT
3. **Paginação**: Implementar em GET /livros
4. **Busca Avançada**: Filtrar por título, autor, ano
5. **Deploy**: Publicar em Heroku/Vercel

---

**Projeto desenvolvido para a disciplina de Análise e Desenvolvimento de Sistemas** 🎓

Para mais informações, consulte **EXECUTAR.md**
