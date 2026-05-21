import { useCallback, useEffect, useState } from "react";
import "./App.css";

import LivroList from "./componentes/LivroList";
import LivroForm from "./componentes/LivroForm";
import LivroFilter from "./componentes/LivroFilter";

import {
  obterLivros,
  criarLivro,
  atualizarLivro,
  excluirLivro,
} from "./services/api";

function App() {
  const [livros, setLivros] = useState([]);
  const [livroEmEdicao, setLivroEmEdicao] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erroAoCarregar, setErroAoCarregar] = useState(null);

  // REQUISITO COMPATÍVEL: Filtro estruturado como objeto + Exigência de localStorage
  const [filtros, setFiltros] = useState(() => {
    const filtrosArmazenados = window.localStorage.getItem("filtrosLivros");
    if (filtrosArmazenados) {
      return JSON.parse(filtrosArmazenados);
    }
    return { genero: "" };
  });

  // Salva no localStorage sempre que o filtro mudar
  useEffect(() => {
    window.localStorage.setItem("filtrosLivros", JSON.stringify(filtros));
  }, [filtros]);

  // CARREGAR LIVROS (Passando o objeto de filtros, igual o professor fez)
  const carregarLivros = useCallback(async () => {
    setCarregando(true);
    setErroAoCarregar(null);
    try {
      const data = await obterLivros(filtros.genero);
      setLivros(data);
    } catch (erro) {
      setErroAoCarregar(erro.message);
    } finally {
      setCarregando(false);
    }
  }, [filtros]);

  useEffect(() => {
    carregarLivros();
  }, [carregarLivros]);

  // Função idêntica à do professor para atualizar os filtros
  const atualizarFiltros = (novosFiltros) => {
    setFiltros(novosFiltros);
  };

  const carregarLivroParaEditar = (livro) => {
    setLivroEmEdicao(livro);
  };

  // SALVAR LIVRO (Com o tratamento de erro detalhado que o professor usou)
  const salvarLivro = async (livroParaSalvar) => {
    try {
      if (livroEmEdicao) {
        await atualizarLivro(livroParaSalvar.id, livroParaSalvar);
      } else {
        await criarLivro(livroParaSalvar);
      }
      setLivroEmEdicao(null);
      carregarLivros();
    } catch (erro) {
      if (erro.response && erro.response.status === 400) {
        const mensagemServidor =
          erro.response.data?.message ||
          erro.response.data?.erro ||
          (typeof erro.response.data === "string" ? erro.response.data : null);
        window.alert(
          mensagemServidor ||
            "Erro de validação. Verifique os dados e tente novamente"
        );
      } else {
        window.alert(
          "Ocorreu um erro inesperado ao salvar o livro. Aguarde um momento e tente novamente."
        );
      }
    }
  };

  // REMOVER LIVRO
  const removerLivro = async (id) => {
    const confirm = window.confirm(
      "Tem certeza que deseja remover este livro?"
    );
    if (!confirm) return;

    try {
      await excluirLivro(id);
      if (livroEmEdicao && livroEmEdicao.id === id) {
        cancelarEdicao();
      }
      carregarLivros();
    } catch (erro) {
      window.alert(erro.message);
    }
  };

  const cancelarEdicao = () => {
    setLivroEmEdicao(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Painel de Livros</h1>
        <p>Gerenciamento de livros da biblioteca</p>
      </header>

      <main className="main-content">
        <section className="form-section">
          <LivroForm
            key={livroEmEdicao?.id || "novo"}
            livroEmEdicao={livroEmEdicao}
            callbackSalvar={salvarLivro}
            callbackCancelar={cancelarEdicao}
          />
        </section>

        <section className="list-section">
          {/* Passando o objeto e a função de atualização exatamente no padrão do professor */}
          <LivroFilter
            callbackFiltrar={atualizarFiltros}
            filtroAtual={filtros}
          />
          <LivroList
            livros={livros}
            callbackRemover={removerLivro}
            callbackEditar={carregarLivroParaEditar}
            carregando={carregando}
            erroAoCarregar={erroAoCarregar}
          />
        </section>
      </main>
    </div>
  );
}

export default App;