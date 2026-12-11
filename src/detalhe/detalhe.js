const produtos = JSON.parse(localStorage.getItem("myabi_produtos")) || [];
const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");
const produto = produtos.find(function (item) {
    return String(item.id) === id;
});

const detalheProduto = document.getElementById("detalhe-produto");
const produtoNaoEncontrado = document.getElementById("produto-nao-encontrado");
const imagemProduto = document.getElementById("imagem-produto");
const mensagemImagem = document.getElementById("mensagem-imagem");
const nomeProduto = document.getElementById("nome-produto");
const categoriaProduto = document.getElementById("categoria-produto");
const descricaoProduto = document.getElementById("descricao-produto");
const precoProduto = document.getElementById("preco-produto");
const formulario = document.getElementById("form-compra");
const quantidade = document.getElementById("quantidade");
const mensagem = document.getElementById("mensagem");
const linkCarrinho = document.getElementById("link-carrinho");

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function exibirProduto() {

    if (!produto) {
        detalheProduto.hidden = true;
        produtoNaoEncontrado.hidden = false;
        return;
    }

    detalheProduto.hidden = false;
    produtoNaoEncontrado.hidden = true;

    nomeProduto.textContent = produto.nome;
    categoriaProduto.textContent = produto.categoria;
    descricaoProduto.textContent = produto.descricao;
    precoProduto.textContent = formatarPreco(produto.preco);

    imagemProduto.alt = produto.nome;

    imagemProduto.onerror = function () {
        imagemProduto.hidden = true;
        mensagemImagem.hidden = false;
    };

    imagemProduto.src = "../" + produto.imagem;
}

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    if (!produto) {
        return;
    }

    const quantidadeCompra = Number(quantidade.value);

    if (!Number.isInteger(quantidadeCompra) || quantidadeCompra < 1) {
        mensagem.textContent = "Informe uma quantidade inteira maior que zero.";
        mensagem.className = "erro";
        linkCarrinho.hidden = true;
        return;
    }

    let carrinho = JSON.parse(localStorage.getItem("myabi_carrinho")) || [];

    const itemExistente = carrinho.find(function (item) {
        return String(item.produtoId) === String(produto.id);
    });

    if (itemExistente) {

        itemExistente.quantidade =
            Number(itemExistente.quantidade) + quantidadeCompra;

    } else {

        const itemCarrinho = {
            produtoId: produto.id,
            nome: produto.nome,
            categoria: produto.categoria,
            preco: produto.preco,
            quantidade: quantidadeCompra,
            imagem: produto.imagem
        };

        carrinho.push(itemCarrinho);
    }

    localStorage.setItem("myabi_carrinho", JSON.stringify(carrinho));

    mensagem.textContent = "Produto adicionado ao carrinho com sucesso!";
    mensagem.className = "sucesso";

    linkCarrinho.hidden = false;

    quantidade.value = 1;
});

exibirProduto();
