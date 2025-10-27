
const CHAVE_API = "61997b8c";
const URL_BASE = "https://www.omdbapi.com/";


const campoBusca = document.getElementById("campo-busca");
const filtroTipo = document.getElementById("filtro-tipo");
const filtroAno = document.getElementById("filtro-ano");
const limite = document.getElementById("limite");
const listaResultados = document.getElementById("lista-resultados");
const mensagemStatus = document.getElementById("mensagem-status");


let termoBusca = "";
let paginaAtual = 1;


async function buscarFilmes() {
  termoBusca = campoBusca.value.trim();

  
  const ano = filtroAno.value.trim();

  let termoParaAPI = termoBusca;

  if (!termoParaAPI && (ano || filtroTipo.value)) {
    termoParaAPI = "movie";
  }


  if (!termoBusca && !ano && !filtroTipo.value) {
    mensagemStatus.textContent = "Digite o nome de um filme ou selecione um ano/tipo para pesquisar.";
    listaResultados.innerHTML = "";
    return;
  }



  mensagemStatus.textContent = "🔄 Buscando filmes...";
  listaResultados.innerHTML = "";

  try {
    const tipo = filtroTipo.value;


    const url = `${URL_BASE}?apikey=${CHAVE_API}&s=${encodeURIComponent(termoParaAPI)}${tipo ? `&type=${tipo}` : ""}${ano ? `&y=${ano}` : ""}&page=${paginaAtual}`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (dados.Response === "False") {
      const mensagemErro = termoParaAPI === "movie"
        ? `Nenhum resultado encontrado para os filtros de Ano/Tipo fornecidos.`
        : `Nenhum resultado encontrado para "${termoParaAPI}".`;

      mensagemStatus.textContent = mensagemErro;
      listaResultados.innerHTML = "";
      return;
    }

 
    const qtdLimite = parseInt(limite.value) || 10;
    const filmes = dados.Search.slice(0, qtdLimite);

    const termoExibido = termoBusca || 'filtros aplicados';

    exibirFilmes(filmes);
    mensagemStatus.textContent = `Mostrando ${filmes.length} resultado(s) para "${termoExibido}"`;

  } catch (erro) {
    console.error(erro);
    mensagemStatus.textContent = "❌ Erro ao buscar filmes. Verifique sua conexão.";
  }
}


function exibirFilmes(filmes) {
  listaResultados.innerHTML = "";
  filmes.forEach(filme => {
    const card = document.createElement("div");
    card.classList.add("card");

    const poster = filme.Poster !== "N/A"
      ? filme.Poster
      : "https://via.placeholder.com/300x450?text=Sem+Poster";

    card.innerHTML = `
      <img src="${poster}" alt="Pôster do filme ${filme.Title}">
      <h3>${filme.Title}</h3>
      <p>Ano: ${filme.Year}</p>
      <p>Tipo: ${filme.Type}</p>
    `;

    listaResultados.appendChild(card);
  });
}
