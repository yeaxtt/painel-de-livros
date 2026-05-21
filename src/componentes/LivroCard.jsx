function LivroCard({ 
    livro, 
    callbackRemover, 
    callbackEditar,
}) {
    return (
        <div className="card livro-card" key={livro.id}>
            <div className="livro-header">
                {/* Exibe o Título do Livro */}
                <h3 className="livro-title">{livro.titulo}</h3>
                {/* Uma tag visual para o Gênero do livro */}
                <span className="tag-genero">{livro.genero}</span>
            </div>
            
            <div className="livro-info">
                <div className="info-row">
                    <span>Autor:</span>
                    <strong>{livro.autor}</strong>
                </div>
                <div className="info-row">
                    <span>Ano de Publicação:</span>
                    <strong>{livro.ano}</strong>
                </div>
            </div>

            <div className="card-actions">
                <button 
                    className="btn-edit btn-sm"
                    onClick={() => callbackEditar(livro)}
                >
                    Editar
                </button>
                <button 
                    className="btn-danger btn-sm"
                    onClick={() => callbackRemover(livro.id)}
                >
                    Excluir
                </button>
            </div>
        </div>
    );
}

export default LivroCard;