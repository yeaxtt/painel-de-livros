// Script para testar a API de Livros
// Execute com: node test-api.js (após iniciar o servidor com npm run server)

const axios = require('axios');

const API = 'http://localhost:3001';

async function testar() {
    try {
        console.log('\n📚 TESTANDO API DE LIVROS\n');

        // 1. Listar todos os livros
        console.log('1️⃣ GET /livros (Listar todos)');
        let response = await axios.get(`${API}/livros`);
        console.log(`✅ Retornou ${response.data.length} livros\n`);

        // 2. Filtrar por gênero
        console.log('2️⃣ GET /livros?genero=Fantasia (Filtrar)');
        response = await axios.get(`${API}/livros?genero=Fantasia`);
        console.log(`✅ Filtrou ${response.data.length} livros do gênero Fantasia\n`);

        // 3. Criar novo livro
        console.log('3️⃣ POST /livros (Criar novo livro)');
        const novoLivro = {
            titulo: 'Dom Casmurro',
            autor: 'Machado de Assis',
            ano: 1899,
            genero: 'Romance'
        };
        response = await axios.post(`${API}/livros`, novoLivro);
        const livroId = response.data.id;
        console.log(`✅ Livro criado com ID ${livroId}\n`);

        // 4. Obter um livro específico
        console.log(`4️⃣ GET /livros/${livroId} (Obter específico)`);
        response = await axios.get(`${API}/livros/${livroId}`);
        console.log(`✅ Obtive: ${response.data.titulo}\n`);

        // 5. Atualizar livro (PUT)
        console.log(`5️⃣ PUT /livros/${livroId} (Atualizar completo)`);
        response = await axios.put(`${API}/livros/${livroId}`, {
            titulo: 'Dom Casmurro (Edição Revisada)',
            autor: 'Machado de Assis',
            ano: 1899,
            genero: 'Romance Clássico'
        });
        console.log(`✅ Livro atualizado: ${response.data.titulo}\n`);

        // 6. Atualizar parcialmente (PATCH)
        console.log(`6️⃣ PATCH /livros/${livroId} (Atualizar parcial)`);
        response = await axios.patch(`${API}/livros/${livroId}`, {
            genero: 'Romance Brasileiro'
        });
        console.log(`✅ Gênero atualizado para: ${response.data.genero}\n`);

        // 7. Listar e validar mudanças
        console.log('7️⃣ GET /livros (Validar mudanças)');
        response = await axios.get(`${API}/livros`);
        console.log(`✅ Total de livros: ${response.data.length}\n`);

        // 8. Deletar livro
        console.log(`8️⃣ DELETE /livros/${livroId} (Remover)`);
        response = await axios.delete(`${API}/livros/${livroId}`);
        console.log(`✅ Livro deletado com sucesso\n`);

        // 9. Validar deleção
        console.log('9️⃣ GET /livros (Confirmar deleção)');
        response = await axios.get(`${API}/livros`);
        console.log(`✅ Total de livros após deleção: ${response.data.length}\n`);

        console.log('✨ Todos os testes passaram com sucesso! ✨\n');

    } catch (erro) {
        if (erro.code === 'ECONNREFUSED') {
            console.error('❌ ERRO: Não consegui conectar ao servidor!');
            console.error('   Certifique-se de que você rodou: npm run server');
        } else {
            console.error('❌ ERRO:', erro.response?.data?.erro || erro.message);
        }
        process.exit(1);
    }
}

testar();
