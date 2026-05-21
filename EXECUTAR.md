# 📚 Aplicação de Gerenciamento de Livros

## Arquitetura

- **Backend**: Express.js rodando na porta `3001`
- **Frontend**: React + Vite rodando na porta `5173`
- **Comunicação**: Axios com CORS habilitado

## 🚀 Como Executar

### Opção 1: Rodar Backend e Frontend em Terminais Separados (Recomendado)

**Terminal 1 - Backend (API Express):**
```bash
npm run server
```

**Terminal 2 - Frontend (React + Vite):**
```bash
npm run dev
```

O servidor estará em: http://localhost:3001
A aplicação React estará em: http://localhost:5173

### Opção 2: Rodar Tudo com Um Comando

```bash
npm run dev-full
```

> Nota: Requer que você tenha `concurrently` instalado globalmente ou via npm

## 📋 Funcionalidades Implementadas

### Backend (server.js)

- **GET /livros** - Lista todos os livros com suporte a filtros por query params
- **GET /livros/:id** - Obtém um livro específico
- **POST /livros** - Cria um novo livro (com validação)
- **PUT /livros/:id** - Atualiza um livro integralmente
- **PATCH /livros/:id** - Atualiza parcialmente um livro
- **DELETE /livros/:id** - Remove um livro

### Frontend (React)

- ✅ **Listagem de Livros** - GET /livros
- ✅ **Cadastro de Livro** - POST /livros
- ✅ **Edição de Livro** - PUT /livros/:id
- ✅ **Remoção de Livro** - DELETE /livros/:id
- ✅ **Filtro por Gênero** - GET /livros?genero=valor
- ✅ **Persistência com localStorage** - Último filtro utilizado é salvo
- ✅ **Componentes Reutilizáveis**:
  - `LivroList.jsx` - Lista de livros
  - `LivroCard.jsx` - Card de cada livro
  - `LivroForm.jsx` - Formulário de cadastro/edição
  - `LivroFilter.jsx` - Filtro por gênero

## 🎯 Requisitos Atendidos

### Configuração Inicial
- ✅ Projeto React com Vite
- ✅ Axios instalado e configurado

### Interface e Funcionalidades
- ✅ Listagem de livros (GET /livros)
- ✅ Cadastro com campos: Título, Autor, Ano e Gênero (POST /livros)
- ✅ Botão "Excluir" para cada livro (DELETE /livros/:id)
- ✅ Edição de livros (PUT /livros/:id)

### Filtro e Persistência
- ✅ Campo de filtro por gênero
- ✅ Query params funcionando (GET /livros?genero=Valor)
- ✅ localStorage persistindo o último filtro
- ✅ Página recarrega com filtro anterior aplicado

### Gerenciamento de Estado
- ✅ Hooks: useState, useEffect
- ✅ Requisições com Axios
- ✅ Tratamento de erros

## 📦 Estrutura de Pastas

```
exercicios_react/
├── server.js                 # API Express
├── package.json
├── src/
│   ├── App.jsx               # Componente principal
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│   ├── services/
│   │   └── api.js            # Cliente Axios
│   ├── componentes/
│   │   ├── LivroList.jsx     # Listagem
│   │   ├── LivroCard.jsx     # Card individual
│   │   ├── LivroForm.jsx     # Formulário
│   │   └── LivroFilter.jsx   # Filtro
│   └── assets/
├── public/
├── vite.config.js
└── index.html
```

## 🔧 Variáveis de Ambiente (Opcional)

Você pode editar o `API_BASE_URL` em `src/services/api.js` para mudar a URL da API:

```javascript
const API_BASE_URL = 'http://localhost:3001'; // Altere aqui se necessário
```

## ⚠️ Notas Importantes

1. **Ordem de Execução**: Sempre inicie o backend antes do frontend
2. **Porta 3001**: Certifique-se que a porta não está em uso
3. **CORS**: Configurado para aceitar apenas `http://localhost:5173`
4. **Dados em Memória**: Os dados são perdidos ao reiniciar o servidor

## 🐛 Troubleshooting

### "Erro: connect ECONNREFUSED"
- Verifique se o servidor backend está rodando em http://localhost:3001

### "CORS error"
- Certifique-se que a porta do frontend é 5173 (padrão do Vite)

### "Porta 3001 já em uso"
- Edite a constante `PORT` em `server.js` ou finalize o processo usando a porta

## 📝 Exemplo de Requisição (cURL)

```bash
# Listar todos os livros
curl http://localhost:3001/livros

# Filtrar por gênero
curl "http://localhost:3001/livros?genero=Fantasia"

# Criar novo livro
curl -X POST http://localhost:3001/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Dom Casmurro","autor":"Machado de Assis","ano":1899,"genero":"Romance"}'
```

---

**Desenvolvido para a disciplina de ADS** 🎓
