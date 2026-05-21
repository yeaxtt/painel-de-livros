import { useState } from "react";

function LivroFilter({ callbackFiltrar, filtroAtual }) {
    // 1. Inicializa o estado lendo a propriedade .genero do objeto enviado pelo App.jsx
    const [genero, setGenero] = useState(filtroAtual?.genero || '');
    
    const filtrar = (event) => {
        event.preventDefault();
        // 2. Retorna um objeto no mesmo formato esperado pelo estado do App.jsx
        callbackFiltrar({ genero: genero.trim() });
    };

    const limparFiltro = () => {
        setGenero('');
        // 3. Reseta o filtro enviando o objeto com a string vazia
        callbackFiltrar({ genero: '' });
    };

    return (
        <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 className="card-title" style={{ marginBottom: '1rem', fontSize: '1.1rem', paddingBottom: '0.5rem' }}>
                Filtrar por Gênero
            </h2>
            <form onSubmit={filtrar} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
                
                <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                    <label htmlFor="filtro-genero">Gênero</label>
                    <input
                        type="text"
                        id="filtro-genero"
                        value={genero}
                        onChange={(event) => setGenero(event.target.value)}
                        placeholder="Ex: Romance, Ficção, Terror..." 
                    />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                        type="button"
                        className="btn-secondary"
                        onClick={limparFiltro}
                        style={{ minWidth: '90px', padding: '0.6rem 1rem', height: '100%' }}>
                        Limpar
                    </button>
                    <button
                        type="submit"
                        className="btn-primary" 
                        style={{ minWidth: '90px', padding: '0.6rem 1rem', height: '100%' }}>
                        Filtrar
                    </button>
                </div>
            </form>
        </div>
    );
}

export default LivroFilter;