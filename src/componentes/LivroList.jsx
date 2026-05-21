import LivroCard from './LivroCard';

function LivroList({
    livros, 
    callbackRemover, 
    callbackEditar,
    carregando,
    erroAoCarregar
}) {
    // 1. Estado de carregamento da API
    if (carregando) {
        return (
            <div className='empty-state'>Carregando livros...</div>
        );
    }

    // 2. Estado de erro na comunicação com o backend
    if (erroAoCarregar) {
        return (
            <div className='empty-state' style={{ color: 'var(--danger-color)' }}>
                {erroAoCarregar}
            </div>
        );
    }

    // 3. Estado de lista vazia (ou nenhum livro correspondente ao filtro)
    if (livros.length === 0) {
        return (
            <div className='empty-state'>
                <p>Nenhum livro encontrado no momento.</p>
                <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                    Adicione um novo livro no formulário ou altere o gênero no filtro.
                </p>
            </div>
        );
    }

    // 4. Renderização da grade de livros encontrados
    return (
        <div className='list-grid'>
            {livros.map((livro) => (
                <LivroCard
                    key={livro.id}
                    livro={livro}
                    callbackRemover={callbackRemover}
                    callbackEditar={callbackEditar}
                />
            ))}
        </div>
    );
}

export default LivroList;