/* ==========================================================
   MYABI - carrinho de compras
   Armazena os produtos no localStorage.
   ========================================================== */

"use strict";

(function () {

    const CHAVE_CARRINHO = "myabi_carrinho";

    const listaCarrinho = document.getElementById("itens-carrinho");
    const totalUnidades = document.getElementById("total-unidades");
    const totalPreco = document.getElementById("total-preco");

    // ---------- localStorage ----------

    function lerCarrinho() {
        try {
            const bruto = localStorage.getItem(CHAVE_CARRINHO);

            if (!bruto) return [];

            const dados = JSON.parse(bruto);

            return Array.isArray(dados) ? dados : [];

        } catch (erro) {
            return [];
        }
    }

    function salvarCarrinho(lista) {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(lista));
    }

    // ---------- formatação ----------

    function formatarPreco(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // ---------- exibição dos produtos ----------

    function mostrarCarrinho() {

        const produtos = lerCarrinho();

        listaCarrinho.textContent = "";

        let unidades = 0;
        let total = 0;

        if (produtos.length === 0) {

            const mensagem = document.createElement("div");
            mensagem.className = "carrinho-vazio";

            const titulo = document.createElement("h4");
            titulo.textContent = "Seu carrinho está vazio.";

            const texto = document.createElement("p");
            texto.textContent = "Os produtos escolhidos aparecerão aqui.";

            mensagem.appendChild(titulo);
            mensagem.appendChild(texto);

            listaCarrinho.appendChild(mensagem);

        } else {

            produtos.forEach(function (produto, indice) {

                const quantidade = Number(produto.quantidade);
                const preco = Number(produto.preco);

                if (
                    !Number.isFinite(quantidade) ||
                    !Number.isFinite(preco) ||
                    quantidade <= 0 ||
                    preco < 0
                ) {
                    return;
                }

                const subtotal = preco * quantidade;

                unidades += quantidade;
                total += subtotal;

                // Caixa do produto
                const item = document.createElement("div");
                item.className = "item-carrinho";

                // Imagem
                const imagem = document.createElement("img");

                imagem.src = produto.imagem || "../imagens/logo-myabi.png";
                imagem.alt = produto.nome || "Produto Myabi Beauty";

                // Informações
                const informacoes = document.createElement("div");
                informacoes.className = "item-info";

                const nome = document.createElement("h4");
                nome.textContent = produto.nome || "Produto";

                const precoUnitario = document.createElement("p");
                precoUnitario.textContent =
                    "Preço: " + formatarPreco(preco);

                const quantidadeProduto = document.createElement("p");
                quantidadeProduto.textContent =
                    "Quantidade: " + quantidade;

                const subtotalProduto = document.createElement("p");
                subtotalProduto.className = "subtotal";
                subtotalProduto.textContent =
                    "Subtotal: " + formatarPreco(subtotal);

                // Botão remover
                const botaoRemover = document.createElement("button");
                botaoRemover.className = "botao-remover";
                botaoRemover.textContent = "Remover";
                botaoRemover.type = "button";

                botaoRemover.addEventListener("click", function () {
                    removerProduto(indice);
                });

                informacoes.appendChild(nome);
                informacoes.appendChild(precoUnitario);
                informacoes.appendChild(quantidadeProduto);
                informacoes.appendChild(subtotalProduto);

                item.appendChild(imagem);
                item.appendChild(informacoes);
                item.appendChild(botaoRemover);

                listaCarrinho.appendChild(item);

            });

        }

        // Atualiza o resumo da compra
        totalUnidades.textContent = unidades;
        totalPreco.textContent = formatarPreco(total);
    }

    // ---------- remoção de produtos ----------

    function removerProduto(indice) {

        const produtos = lerCarrinho();

        produtos.splice(indice, 1);

        salvarCarrinho(produtos);

        mostrarCarrinho();
    }

    // ---------- inicialização ----------

    mostrarCarrinho();

})();