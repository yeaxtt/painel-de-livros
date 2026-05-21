import express from 'express';
import cors from 'cors';

// Criar app Express
const app = express();
// Constante para a porta padrão
const PORT = 3001;

// Middlewares
app.use(express.json());
// Substitua o bloco do cors por este no seu backend:
// Substitua o bloco antigo por este para liberar o acesso ao React (porta 5174)
// Substitua o bloco antigo por este (com as duas portas liberadas)
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
}));

// Rotas (Endpoints)
app.get('/', (req, res) => {
    const paginaHtml = `
        <!DOCTYPE html>
        <html>
        <head><title>API de Livros</title></head>
        <body style="background-color: #333; color: white; font-family: sans-serif; text-align: center; padding: 50px;">
            <h1>Olá! 📚</h1>
            <p>Esta é a API REST de Livros</p>
            <p>Acesse os endpoints disponíveis em:</p>
            <ul style="text-align: left; display: inline-block;">
                <li>GET /livros - Obtém todos os livros</li>
                <li>GET /livros/:id - Obtém um livro específico</li>
                <li>POST /livros - Cria um novo livro</li>
                <li>PUT /livros/:id - Atualiza um livro</li>
                <li>DELETE /livros/:id - Remove um livro</li>
            </ul>
        </body>
        </html>
    `;
    res.send(paginaHtml);
});

// 1. GET: Retorna todos os livros
app.get('/livros', (req, res) => {
    const { titulo, autor, genero, ano } = req.query;
    if (titulo || autor || genero || ano) {
        const livrosFiltrados = livros.filter(livro => {
            if (titulo && typeof titulo === 'string' 
                && !livro.titulo.toLowerCase().includes(titulo.toLowerCase())) {
                return false;
            }
            if (autor && typeof autor === 'string'
                && !livro.autor.toLowerCase().includes(autor.toLowerCase())) {
                return false;
            }
            if (genero && typeof genero === 'string'
                && !livro.genero.toLowerCase().includes(genero.toLowerCase())) {
                return false;
            }
            if (ano && typeof ano === 'string'
                && String(livro.ano) !== ano) {
                return false;
            }
            return true;
        });
        return res.json(livrosFiltrados);
    }
    res.json(livros);
});

// 2. GET: (por ID): Retorna um livro específico
app.get('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const livro = livros.find(livro => livro.id === id);

    if (!livro) {
        // 404 Not Found
        return res.status(404).json({ erro: "Livro não encontrado." });
    }

    res.json(livro);
});

// 3. POST: Cria um novo livro
app.post('/livros', (req, res) => {
    const { titulo, autor, ano, genero } = req.body;

    // Validação básica (400 Bad Request)
    if (!titulo || !autor || !ano || !genero) {
        return res.status(400).json({
            erro: "Título, autor, ano e gênero são campos obrigatórios"
        });
    }

    const novoLivro = new Livro(
        proximoId++,
        titulo,
        autor,
        ano,
        genero,
    );

    livros.push(novoLivro);

    // 201 Created
    res.status(201).json(novoLivro);
});

// 4. PUT: Substitui integralmente um livro
app.put('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);

    if (index < 0) {
        // 404 Not Found
        return res.status(404).json({ erro: "Livro não encontrado"});
    }

    const { titulo, autor, ano, genero } = req.body;
    // Validação básica (400 Bad Request)
    if (!titulo || !autor || !ano || !genero) {
        return res.status(400).json({
            erro: "Título, autor, ano e gênero são campos obrigatórios"
        });
    }

    // Substitui todo o objeto, mantendo o ID
    Object.assign(livros[index], {
        titulo, autor, ano, genero
    });

    res.status(200).json(livros[index]);
});

// 5. PATCH: Atualiza parcialmente um livro
app.patch('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);

    if (index < 0) {
        // 404 Not Found
        return res.status(404).json({ erro: "Livro não encontrado." });
    }

    const { titulo, autor, ano, genero } = req.body;
    if (!titulo && !autor && !ano && !genero) {
        // 400 Bad Request
        return res.status(400).json({ 
            erro: "Informe algum campo para atualizar"
        });
    }

    if (titulo) livros[index].titulo = titulo;
    if (autor) livros[index].autor = autor;
    if (ano) livros[index].ano = ano;
    if (genero) livros[index].genero = genero;

    res.status(200).json(livros[index]);
});

// 6. DELETE: Remove um livro
app.delete('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);

    if (index < 0) {
        // 404 Not Found
        return res.status(404).json({ erro: "Livro não encontrado" });
    }

    livros.splice(index, 1);

    // 204 No Content
    res.status(204).send();
});

// Inicialização do Servidor
app.listen(PORT, () => {
    console.log(`Servidor de Livros rodando em: http://localhost:${PORT}`);
});

// Modelo (Classe Livro)
class Livro {
    constructor(id, titulo, autor, ano, genero) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.genero = genero;
        this.dataDeCadastro = new Date().toISOString();
    }
}

// Banco de dados em memória (simulação)
let livros = [
    new Livro(1, 'O Senhor dos Anéis', 'J.R.R. Tolkien', 1954, 'Fantasia'),
    new Livro(2, '1984', 'George Orwell', 1949, 'Distopia'),
    new Livro(3, 'O Primo Basílio', 'Eça de Queirós', 1878, 'Romance'),
    new Livro(4, 'O Cortiço', 'Aluísio de Azevedo', 1890, 'Romance'),
];

// Variável para controlar o ID autoincremento
let proximoId = 5;
