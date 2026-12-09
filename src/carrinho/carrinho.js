
"use strict";

// Chave utilizada para guardar o carrinho
const CHAVE_CARRINHO = "myabi_carrinho";

// Recupera os produtos salvos
function lerCarrinho() {
    try {
        const dados = localStorage.getItem(CHAVE_CARRINHO);

        if (!dados) {
            return [];
        }

        const produtos = JSON.parse(dados);

        return Array.isArray(produtos) ? produtos : [];

    } catch (erro) {
        return [];
    }
}

// Salva os produtos no navegador
function salvarCarrinho(carrinho) {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

// Mostra os produtos na tela
function mostrarCarrinho() {

    const carrinho = lerCarrinho();

    const lista = document.getElementById("itens-carrinho");

    let totalUnidades = 0;
    let totalPreco = 0;

    lista.textContent = "";

    if (carrinho.length === 0) {

        lista.textContent = "Seu carrinho está vazio.";

    } else {

        for (let i = 0; i < carrinho.length; i++) {

            const produto = carrinho[i];

            const subtotal = Number(produto.preco) * Number(produto.quantidade);

            totalUnidades += Number(produto.quantidade);
            totalPreco += subtotal;

            const item = document.createElement("div");
            item.className = "item-carrinho";

            const imagem = document.createElement("img");
            imagem.src = produto.imagem || "../imagens/logo-myabi.png";
            imagem.alt = produto.nome;

            imagem.onerror = function () {
                this.onerror = null;
                this.src = "../imagens/logo-myabi.png";
            };

            const informacoes = document.createElement("div");
            informacoes.className = "item-info";

            const nome = document.createElement("h3");
            nome.textContent = produto.nome;

            const preco = document.createElement("p");
            preco.textContent =
                "R$ " + Number(produto.preco).toFixed(2) + " / unidade";

            const quantidade = document.createElement("p");
            quantidade.textContent =
                "Quantidade: " + produto.quantidade;

            const valorSubtotal = document.createElement("p");
            valorSubtotal.className = "subtotal";
            valorSubtotal.textContent =
                "Subtotal: R$ " + subtotal.toFixed(2);

            const botao = document.createElement("button");
            botao.textContent = "Remover";
            botao.className = "botao-remover";

            botao.onclick = function () {
                removerProduto(i);
            };

            informacoes.appendChild(nome);
            informacoes.appendChild(preco);
            informacoes.appendChild(quantidade);
            informacoes.appendChild(valorSubtotal);

            item.appendChild(imagem);
            item.appendChild(informacoes);
            item.appendChild(botao);

            lista.appendChild(item);
        }
    }

    // Atualiza os totais
    document.getElementById("total-unidades").textContent =
        totalUnidades;

    document.getElementById("total-preco").textContent =
        "R$ " + totalPreco.toFixed(2);
}

// Remove um produto do carrinho
function removerProduto(indice) {

    const carrinho = lerCarrinho();

    carrinho.splice(indice, 1);

    salvarCarrinho(carrinho);

    mostrarCarrinho();
}

// Executa quando a página abre
mostrarCarrinho();