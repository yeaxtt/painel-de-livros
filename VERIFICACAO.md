# ✅ Checklist de Verificação

Complete os passos abaixo para garantir que tudo está funcionando perfeitamente:

## 1️⃣ Verificar Instalação

- [ ] `npm install` foi executado com sucesso
- [ ] Pasta `node_modules` existe
- [ ] Arquivo `package-lock.json` foi atualizado

```bash
# Verificar
ls node_modules | grep express
ls node_modules | grep cors
ls node_modules | grep axios
```

## 2️⃣ Backend - Iniciar Servidor

```bash
npm run server
```

**Resultado esperado:**
```
Servidor de Livros rodando em: http://localhost:3001
```

✅ Se você vir essa mensagem, o backend está ok!

- [ ] Servidor iniciou sem erros
- [ ] Porta 3001 disponível
- [ ] Mensagem "Servidor rodando em http://localhost:3001" apareceu

## 3️⃣ Backend - Testar Endpoints

Com o servidor rodando, em OUTRO terminal, execute:

```bash
node test-api.js
```

**Resultado esperado:**
```
📚 TESTANDO API DE LIVROS

1️⃣ GET /livros (Listar todos)
✅ Retornou X livros

2️⃣ GET /livros?genero=Fantasia (Filtrar)
✅ Filtrou X livros do gênero Fantasia

... (mais testes)

✨ Todos os testes passaram com sucesso! ✨
```

- [ ] Todos os testes passaram
- [ ] Endpoints estão respondendo
- [ ] Filtro por gênero funcionando
- [ ] CRUD funcionando

## 4️⃣ Frontend - Iniciar Vite

Em OUTRO terminal (deixe o servidor rodando):

```bash
npm run dev
```

**Resultado esperado:**
```
  VITE v8.0.12  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

✅ Se você vir essa mensagem, o frontend está ok!

- [ ] Vite iniciou sem erros
- [ ] Frontend disponível em http://localhost:5173
- [ ] React está compilando

## 5️⃣ Frontend - Testar Interface

Abra **http://localhost:5173** no navegador:

- [ ] Página carrega sem erros (verificar console)
- [ ] Lista de livros aparece
- [ ] Filtro por gênero está visível
- [ ] Formulário de novo livro existe
- [ ] Botões de editar/deletar aparecem em cada livro

### 5.1 Testar Cadastro

1. Preencha o formulário com um novo livro
2. Clique em "Salvar Livro"
3. Verifique se o novo livro aparece na lista

- [ ] Novo livro apareceu na lista
- [ ] IDs são diferentes para cada livro
- [ ] Form foi limpo após salvar

### 5.2 Testar Filtro

1. Digite um gênero no campo de filtro (ex: "Fantasia")
2. Clique em "Filtrar"
3. A lista deve mostrar apenas livros daquele gênero

- [ ] Filtro está funcionando
- [ ] Apenas livros do gênero aparecem
- [ ] Botão "Limpar" funciona

### 5.3 Testar Edição

1. Clique no botão "Editar" de um livro
2. Modifique os dados
3. Clique em "Salvar Livro"

- [ ] Livro foi atualizado
- [ ] Dados foram modificados corretamente
- [ ] Formulário passou para edição

### 5.4 Testar Deleção

1. Clique no botão "Excluir" de um livro
2. Confirme a exclusão

- [ ] Livro foi removido da lista
- [ ] Lista foi atualizada
- [ ] Nenhuma mensagem de erro

## 6️⃣ Testar localStorage

1. No navegador, abra DevTools (F12)
2. Vá para "Application" → "Local Storage" → "http://localhost:5173"
3. Procure por "filtrosLivros"

- [ ] Chave "filtrosLivros" existe
- [ ] Contém um JSON com o filtro atual

### 6.1 Testar Persistência

1. Filtre por um gênero
2. Recarregue a página (F5)

- [ ] O filtro anterior foi recuperado
- [ ] A lista filtrada aparece automaticamente

## 7️⃣ Teste de Erro (Opcional)

### Deletar servidor e tentar usar frontend

1. Feche o terminal do backend
2. Tente criar um novo livro no frontend

- [ ] Erro de conexão aparecer no console
- [ ] Interface continua responsiva
- [ ] Mensagem de erro é amigável

## 📋 Resumo Final

- [ ] Backend rodando em http://localhost:3001
- [ ] Frontend rodando em http://localhost:5173
- [ ] CRUD de livros funcionando
- [ ] Filtro por gênero funcionando
- [ ] localStorage persistindo dados
- [ ] Sem erros no console do navegador
- [ ] Sem erros no terminal

## ⚠️ Se Algo Não Funcionar

### Erro de Conexão
```bash
# Certifique-se que o backend está rodando
npm run server

# Em outro terminal
npm run dev
```

### Porta Já em Uso
```bash
# Altere em server.js
const PORT = 3001; // Mude para 3002, 3003, etc

# Ou em vite.config.js
export default defineConfig({
  server: {
    port: 5174 // Mude a porta do frontend
  }
})
```

### Erro CORS
- Verifique se o CORS está configurado em server.js
- Verifique se a URL do frontend é http://localhost:5173

### Módulos Não Encontrados
```bash
# Reinstale dependências
rm -r node_modules
rm package-lock.json
npm install
```

---

**Quando tudo estiver checkado ✅, seu projeto está pronto para uso!** 🎉

Qualquer dúvida, consulte os arquivos:
- `EXECUTAR.md` - Instruções de execução
- `README_PROJETO.md` - Documentação completa
- `server.js` - Código da API
- `src/App.jsx` - Código do frontend
