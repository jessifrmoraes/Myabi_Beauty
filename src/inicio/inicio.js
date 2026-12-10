const produtos = JSON.parse(localStorage.getItem("myabi_produtos")) || [];
const lista = document.getElementById("lista-produtos");

// Cria um elemento com classe e texto
function criar(tag, classe, texto) {
    const elemento = document.createElement(tag);
    elemento.className = classe;
    elemento.textContent = texto;
    return elemento;
}

function criarCard(produto) {
    const card = criar("div", "card", "");

    const imagem = criar("img", "", "");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;
    imagem.onerror = function () {
        imagem.replaceWith(criar("div", "sem-imagem", "Imagem indisponível"));
    };

    const preco = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const link = criar("a", "botao", "Ver produto");
    link.href = "detalhe/detalhe.html?id=" + produto.id;

    const linha = criar("div", "linha", "");
    linha.append(criar("strong", "", preco), link);

    card.append(
        imagem,
        criar("span", "categoria", produto.categoria),
        criar("h3", "", produto.nome),
        linha
    );
    return card;
}

document.getElementById("mensagem").hidden = produtos.length > 0;

produtos.forEach(function (produto) {
    lista.appendChild(criarCard(produto));
});