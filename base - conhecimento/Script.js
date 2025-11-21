let cardContainer = document.querySelector(".card-container");
let dados = []; 

async function iniciarBusca() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);

        // Adiciona o listener para o campo de busca
        const caixaBusca = document.getElementById("caixa-busca");
        const botaoBusca = document.getElementById("botao-busca");

        botaoBusca.addEventListener("click", () => {
            const termoBuscado = caixaBusca.value.toLowerCase();
            const dadosFiltrados = dados.filter(dado => 
                dado.nome.toLowerCase().includes(termoBuscado) || 
                dado.descricao.toLowerCase().includes(termoBuscado)
            );
            renderizarCards(dadosFiltrados);
        });
    } catch (error) {
        console.error("Erro ao buscar ou processar os dados:", error);
    }
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML =     
         `<h2>${dado.nome}</h2>
          <p>${dado.data_criacao}</p>
         <p>${dado.descricao}</p>
          <a href="${dado.link}" target="_blank">saiba mais</a>`;   
        cardContainer.appendChild(article);
    }
}

// Chama a função para carregar os dados e configurar a busca
iniciarBusca();