let produtos = JSON.parse(localStorage.getItem("myabi_produtos")) || [];
const formulario = document.getElementById("form-produto");
const nome = document.getElementById("nome");
const categoria = document.getElementById("categoria");
const preco = document.getElementById("preco");
const imagem = document.getElementById("imagem");
const descricao = document.getElementById("descricao");
const previaImagem = document.getElementById("previa-imagem");
const mensagemImagem = document.getElementById("mensagem-imagem");
const mensagem = document.getElementById("mensagem");
const mensagemLista = document.getElementById("mensagem-lista");
const listaProdutos = document.getElementById("lista-produtos");


function salvarProdutos() {
    localStorage.setItem("myabi_produtos", JSON.stringify(produtos));
}

function exibirMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarPrevia() {

    if (imagem.value.trim() === "") {
        previaImagem.hidden = true;
        mensagemImagem.hidden = false;
        mensagemImagem.textContent = "Nenhuma imagem selecionada.";
        return;
    }

    previaImagem.onload = function () {
        previaImagem.hidden = false;
        mensagemImagem.hidden = true;
    };

    previaImagem.onerror = function () {
        previaImagem.hidden = true;
        mensagemImagem.hidden = false;
        mensagemImagem.textContent = "Imagem indisponível. Verifique o caminho.";
    };

    previaImagem.src = "../" + imagem.value.trim();
}

imagem.addEventListener("input", atualizarPrevia);

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    // Validar campos obrigatórios

    if (
        nome.value.trim() === "" ||
        categoria.value.trim() === "" ||
        preco.value.trim() === "" ||
        imagem.value.trim() === "" ||
        descricao.value.trim() === ""
    ) {
        exibirMensagem("Preencha todos os campos.", "erro");
        return;
    }

    if (isNaN(Number(preco.value)) || Number(preco.value) < 0) {
        exibirMensagem("Informe um preço válido.", "erro");
        return;
    }

    const produto = {
        id: Date.now(),
        nome: nome.value.trim(),
        categoria: categoria.value.trim(),
        preco: Number(preco.value),
        imagem: imagem.value.trim(),
        descricao: descricao.value.trim()
    };

    produtos.push(produto);

    salvarProdutos();
    listarProdutos();
    formulario.reset();
    atualizarPrevia();
    exibirMensagem("Produto cadastrado com sucesso!", "sucesso");
});


function listarProdutos() {

    listaProdutos.textContent = "";

    if (produtos.length === 0) {
        mensagemLista.hidden = false;
        return;
    }

    mensagemLista.hidden = true;

    produtos.forEach(function (produto) {

        // Criar card

        const card = document.createElement("div");
        card.className = "card-produto";


        const foto = document.createElement("img");
        foto.alt = produto.nome;

        foto.onerror = function () {
            const aviso = document.createElement("p");
            aviso.textContent = "Imagem indisponível.";
            foto.replaceWith(aviso);
        };

        foto.src = "../" + produto.imagem;

        const titulo = document.createElement("h3");
        titulo.textContent = produto.nome;
        const textoCategoria = document.createElement("p");
        textoCategoria.textContent = "Categoria: " + produto.categoria;
        const textoDescricao = document.createElement("p");
        textoDescricao.textContent = produto.descricao;
        const textoPreco = document.createElement("p");
        textoPreco.textContent = "Preço: " + formatarPreco(produto.preco);
        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", function () {
            removerProduto(produto.id);
        });

        card.appendChild(foto);
        card.appendChild(titulo);
        card.appendChild(textoCategoria);
        card.appendChild(textoDescricao);
        card.appendChild(textoPreco);
        card.appendChild(botaoRemover);

        listaProdutos.appendChild(card);
    });
}


function removerProduto(id) {

    const confirmar = confirm("Deseja realmente remover este produto?");

    if (confirmar) {

        produtos = produtos.filter(function (produto) {
            return produto.id !== id;
        });

        salvarProdutos();
        listarProdutos();
        exibirMensagem("Produto removido com sucesso!", "sucesso");
    }
}

listarProdutos();
