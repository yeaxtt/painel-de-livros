import axios from 'axios';

// Criamos a instância apontando para o seu servidor que está vivo na 3001
const api = axios.create({
  baseURL: 'http://localhost:3001'
});

// Busca os livros e aceita o filtro de gênero
export async function obterLivros(genero = '') {
  try {
    const params = {};
    if (genero) {
      params.genero = genero;
    }
    
    // Usamos a instância 'api' que o App.jsx espera
    const response = await api.get('/livros', { params });
    return response.data;
  } catch (erro) {
    console.error('Erro ao obter livros:', erro);
    throw erro;
  }
}

// Cadastra um novo livro (POST /livros)
export async function criarLivro(livro) {
  try {
    const response = await api.post('/livros', {
      titulo: livro.titulo,
      autor: livro.autor,
      ano: Number(livro.ano),
      genero: livro.genero
    });
    return response.data;
  } catch (erro) {
    console.error('Erro ao criar livro:', erro);
    throw erro;
  }
}

// Atualiza um livro existente (PUT /livros/:id)
export async function atualizarLivro(id, livro) {
  try {
    const response = await api.put(`/livros/${id}`, {
      titulo: livro.titulo,
      autor: livro.autor,
      ano: Number(livro.ano),
      genero: livro.genero
    });
    return response.data;
  } catch (erro) {
    console.error('Erro ao atualizar livro:', erro);
    throw erro;
  }
}

// Exclui um livro (DELETE /livros/:id)
export async function excluirLivro(id) {
  try {
    await api.delete(`/livros/${id}`);
    return { success: true };
  } catch (erro) {
    console.error('Erro ao excluir livro:', erro);
    throw erro;
  }
}