// Busca os produtos salvos. Se não tiver nada, usa uma lista vazia
const produtos = JSON.parse(localStorage.getItem("myabi_produtos")) || [];

const lista = document.getElementById("lista-produtos");
const mensagem = document.getElementById("mensagem");

// Mostra a mensagem se não tiver produtos
if (produtos.length === 0) {
    mensagem.hidden = false;
}

// Cria um card para cada produto
produtos.forEach(function (produto) {
    const card = document.createElement("div");
    card.className = "card";

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    // Se a imagem não for encontrada, mostra um aviso
    imagem.onerror = function () {
        const aviso = document.createElement("p");
        aviso.textContent = "Imagem indisponível";
        imagem.replaceWith(aviso);
    };

    const categoria = document.createElement("span");
    categoria.className = "categoria";
    categoria.textContent = produto.categoria;

    const nome = document.createElement("h3");
    nome.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const link = document.createElement("a");
    link.className = "botao";
    link.textContent = "Ver produto";
    link.href = "detalhe/detalhe.html?id=" + produto.id;

    card.append(imagem, categoria, nome, preco, link);
    lista.appendChild(card);
});