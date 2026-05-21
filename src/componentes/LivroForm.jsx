import { useState, useEffect } from "react";

function LivroForm({ livroEmEdicao, callbackSalvar, callbackCancelar }) {
    // Estados baseados nos campos solicitados para o livro
    const [titulo, setTitulo] = useState(livroEmEdicao?.titulo || '');
    const [autor, setAutor] = useState(livroEmEdicao?.autor || '');
    const [ano, setAno] = useState(livroEmEdicao?.ano || '');
    const [genero, setGenero] = useState(livroEmEdicao?.genero || '');

    // Efeito para recarregar os dados no form caso o livro em edição mude no App.jsx
    useEffect(() => {
        setTitulo(livroEmEdicao?.titulo || '');
        setAutor(livroEmEdicao?.autor || '');
        setAno(livroEmEdicao?.ano || '');
        setGenero(livroEmEdicao?.genero || '');
    }, [livroEmEdicao]);

    const limparFormulario = () => {
        setTitulo('');
        setAutor('');
        setAno('');
        setGenero('');
    };

    const salvarLivro = (event) => {
        event.preventDefault();

        // Validação simples dos campos obrigatórios
        if (!titulo.trim() || !autor.trim() || !ano || !genero.trim()) {
            window.alert('Todos os campos são obrigatórios para o cadastro do livro.');
            return;
        }

        // Monta o objeto final do livro respeitando os tipos corretos
        const livroParaSalvar = {
            id: livroEmEdicao ? livroEmEdicao.id : undefined, // O backend gera o id no POST se for novo
            titulo: titulo.trim(),
            autor: autor.trim(),
            ano: Number(ano),
            genero: genero.trim()
        };

        callbackSalvar(livroParaSalvar);
        limparFormulario();
    };

    return (
        <div className="card">
            <h2 className="card-title">
                {livroEmEdicao ? 'Editar Livro' : 'Novo Livro'}
            </h2>
            <form onSubmit={salvarLivro} className="livro-form">
                
                <div className="form-group">
                    <label htmlFor="titulo">Título do Livro *</label>
                    <input 
                        type="text" 
                        id="titulo" 
                        value={titulo} 
                        onChange={(event) => setTitulo(event.target.value)} 
                        placeholder="Ex: O Senhor dos Anéis"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="autor">Autor *</label>
                    <input 
                        type="text" 
                        id="autor" 
                        value={autor} 
                        onChange={(event) => setAutor(event.target.value)} 
                        placeholder="Ex: J.R.R. Tolkien"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="ano">Ano de Publicação *</label>
                    <input 
                        type="number" 
                        id="ano" 
                        value={ano} 
                        onChange={(event) => setAno(event.target.value)} 
                        placeholder="Ex: 1954"
                        min="1"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="genero">Gênero *</label>
                    <input 
                        type="text" 
                        id="genero" 
                        value={genero} 
                        onChange={(event) => setGenero(event.target.value)} 
                        placeholder="Ex: Fantasia"
                        required
                    />
                </div>

                <div className="livro-form-actions" style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                    {livroEmEdicao && (
                        <button 
                            type="button" 
                            className="btn-secondary" 
                            onClick={callbackCancelar}
                        >
                            Cancelar Edição
                        </button>
                    )}

                    <button type="submit" className="btn-primary">
                        {livroEmEdicao ? 'Atualizar Livro' : 'Cadastrar Livro'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default LivroForm;