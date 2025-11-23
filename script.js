const cardContainer = document.querySelector('.card-container');
const campoBusca = document.getElementById('campo-busca');
const botaoBusca = document.getElementById('botao-busca');

let dados = [];

// Função para carregar os dados do JSON e renderizar todos os cards inicialmente.
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

// Função que filtra os dados com base no termo de busca e renderiza os resultados.
function buscar() {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos.
    for (let dado of cardsParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank" >Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Adiciona o evento de clique ao botão de busca.
botaoBusca.addEventListener('click', buscar);

// Carrega os dados assim que o script é executado.
carregarDados();
