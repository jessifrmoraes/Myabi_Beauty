const CHAVE_CARRINHO = "myabi_carrinho";
const CHAVE_PRODUTOS = "myabi_produtos";

const listaCarrinho = document.getElementById("lista-carrinho");
const resumoCarrinho = document.getElementById("resumo-carrinho");
const mensagemVazio = document.getElementById("mensagem");
const subtotalEl = document.getElementById("subtotal");
const freteEl = document.getElementById("frete");
const totalEl = document.getElementById("total");
const btnFinalizar = document.getElementById("btn-finalizar");
const statusPedido = document.getElementById("status-pedido");

function criar(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

function formatarMoeda(valor) {
    return (Number(valor) || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function lerCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch {
        return [];
    }
}

function salvarCarrinho(itens) {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
}

function alterarQuantidade(index, delta) {
    const itens = lerCarrinho();
    if (!itens[index]) return;

    const qtdAtual = Number(itens[index].quantidade) || 1;
    const novaQtd = qtdAtual + delta;

    if (novaQtd <= 0) {
        itens.splice(index, 1);
    } else {
        itens[index].quantidade = novaQtd;
    }

    salvarCarrinho(itens);
    renderizar();
}

function removerItem(index) {
    const itens = lerCarrinho();
    itens.splice(index, 1);
    salvarCarrinho(itens);
    renderizar();
}

function criarItemCard(item, index) {
    const card = criar("div", "card item-carrinho", "");

    const info = criar("div", "item-info", "");
    const titulo = criar("h3", "", item.nome || "Produto sem nome");
    const categoria = item.categoria ? criar("span", "categoria", item.categoria) : null;
    const precoUnitario = criar(
        "p",
        "",
        `${formatarMoeda(item.preco)} cada`
    );

    if (categoria) info.append(categoria);
    info.append(titulo, precoUnitario);

    const controles = criar("div", "item-controles", "");
    const btnMenos = criar("button", "btn-qtd", "-");
    btnMenos.type = "button";
    btnMenos.addEventListener("click", () => alterarQuantidade(index, -1));

    const qtdTexto = criar("span", "", String(Number(item.quantidade) || 1));

    const btnMais = criar("button", "btn-qtd", "+");
    btnMais.type = "button";
    btnMais.addEventListener("click", () => alterarQuantidade(index, 1));

    const subtotalItem = criar(
        "strong",
        "",
        formatarMoeda((Number(item.preco) || 0) * (Number(item.quantidade) || 1))
    );

    const btnRemover = criar("button", "btn-remover", "Remover");
    btnRemover.type = "button";
    btnRemover.addEventListener("click", () => removerItem(index));

    controles.append(btnMenos, qtdTexto, btnMais, subtotalItem, btnRemover);
    card.append(info, controles);

    return card;
}

function renderizar() {
    const itens = lerCarrinho();
    listaCarrinho.innerHTML = "";

    const temItens = itens.length > 0;
    mensagemVazio.hidden = temItens;
    resumoCarrinho.hidden = !temItens;

    if (!temItens) {
        subtotalEl.textContent = formatarMoeda(0);
        freteEl.textContent = formatarMoeda(0);
        totalEl.textContent = formatarMoeda(0);
        return;
    }

    let subtotal = 0;

    itens.forEach((item, index) => {
        const preco = Number(item.preco) || 0;
        const qtd = Number(item.quantidade) || 1;
        subtotal += preco * qtd;
        listaCarrinho.appendChild(criarItemCard(item, index));
    });

    const frete = subtotal > 0 ? 15 : 0;
    const total = subtotal + frete;

    subtotalEl.textContent = formatarMoeda(subtotal);
    freteEl.textContent = formatarMoeda(frete);
    totalEl.textContent = formatarMoeda(total);
}

btnFinalizar.addEventListener("click", () => {
    const itens = lerCarrinho();
    if (itens.length === 0) return;

    salvarCarrinho([]);
    renderizar();
    statusPedido.textContent = "Compra finalizada com sucesso!";
});

renderizar();