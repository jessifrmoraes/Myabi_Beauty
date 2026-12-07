/* ==========================================================
   MYABI - cadastro de usuário
   Salva nome e e-mail no localStorage (chave myabi_usuarios).
   A senha é só demonstrativa: é conferida, mas NÃO é salva.

   Este arquivo e o acesso.js ficam na mesma página. O bloco
   (function () { ... })(); mantém as variáveis de cada arquivo
   separadas, para que os nomes iguais não entrem em conflito.
   ========================================================== */

"use strict";

(function () {

  const CHAVE_USUARIOS = "myabi_usuarios";
  const SENHA_DEMO = "teste123"; // senha fictícia, igual para todos

  const formCadastro = document.getElementById("form-cadastro");
  const msgCadastro = document.getElementById("msg-cadastro");
  const resumoCadastros = document.getElementById("resumo-cadastros");

  // ---------- localStorage ----------
  function lerUsuarios() {
    try {
      const bruto = localStorage.getItem(CHAVE_USUARIOS);
      if (!bruto) return []; // primeiro acesso: ainda não há cadastros
      const dados = JSON.parse(bruto);
      return Array.isArray(dados) ? dados : [];
    } catch (erro) {
      return [];
    }
  }

  function salvarUsuarios(lista) {
    localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
  }

  // ---------- validação ----------
  function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function normalizarEmail(email) {
    return email.trim().toLowerCase();
  }

  // ---------- mensagens (sempre como texto, nunca como HTML) ----------
  function mostrarErroCampo(idCampo, texto) {
    const input = document.getElementById(idCampo);
    input.closest(".campo").classList.add("campo--erro");
    input.setAttribute("aria-invalid", "true");
    document.getElementById("erro-" + idCampo).textContent = texto;
  }

  function limparErros() {
    formCadastro.querySelectorAll(".campo").forEach(function (campo) {
      campo.classList.remove("campo--erro");
    });
    formCadastro.querySelectorAll("input").forEach(function (input) {
      input.removeAttribute("aria-invalid");
    });
    formCadastro.querySelectorAll(".campo__erro").forEach(function (erro) {
      erro.textContent = "";
    });
  }

  function mostrarMensagem(tipo, texto) {
    msgCadastro.textContent = texto;
    msgCadastro.className = "mensagem mensagem--" + tipo;
    msgCadastro.hidden = false;
  }

  function esconderMensagem() {
    msgCadastro.textContent = "";
    msgCadastro.hidden = true;
  }

  // ---------- resumo dos cadastros ----------
  function atualizarResumo() {
    const usuarios = lerUsuarios();
    if (usuarios.length === 0) {
      resumoCadastros.textContent = "Nenhum cadastro salvo neste navegador ainda.";
      return;
    }
    const ultimo = usuarios[usuarios.length - 1];
    const plural = usuarios.length === 1 ? "cadastro salvo" : "cadastros salvos";
    resumoCadastros.textContent =
      usuarios.length + " " + plural + " neste navegador. Último: " + ultimo.nome + ".";
  }

  // ---------- cadastro ----------
  function tratarCadastro(evento) {
    evento.preventDefault();
    limparErros();
    esconderMensagem();

    const nome = document.getElementById("cad-nome").value.trim();
    const email = normalizarEmail(document.getElementById("cad-email").value);
    const senha = document.getElementById("cad-senha").value;
    let valido = true;

    if (nome === "") {
      mostrarErroCampo("cad-nome", "Informe seu nome.");
      valido = false;
    } else if (nome.length < 3 || !/[A-Za-zÀ-ÿ]/.test(nome)) {
      mostrarErroCampo("cad-nome", "O nome deve ter pelo menos 3 caracteres e conter letras.");
      valido = false;
    }

    if (email === "") {
      mostrarErroCampo("cad-email", "Informe seu e-mail.");
      valido = false;
    } else if (!emailValido(email)) {
      mostrarErroCampo("cad-email", "Digite um e-mail válido, como ana@email.com.");
      valido = false;
    }

    if (senha === "") {
      mostrarErroCampo("cad-senha", "Informe a senha.");
      valido = false;
    } else if (senha !== SENHA_DEMO) {
      mostrarErroCampo("cad-senha", "Use a senha demonstrativa indicada abaixo (teste123).");
      valido = false;
    }

    if (!valido) {
      mostrarMensagem("erro", "Corrija os campos indicados para concluir o cadastro.");
      return;
    }

    const usuarios = lerUsuarios();
    const jaExiste = usuarios.some(function (u) { return u.email === email; });
    if (jaExiste) {
      mostrarErroCampo("cad-email", "Este e-mail já está cadastrado. Use a área de acesso.");
      mostrarMensagem("erro", "Não foi possível cadastrar: e-mail já existente.");
      return;
    }

    // a senha não é guardada: só nome e e-mail
    usuarios.push({ id: Date.now(), nome: nome, email: email });
    salvarUsuarios(usuarios);

    formCadastro.reset();
    const campoAcesso = document.getElementById("log-email"); // só existe na tela única
    if (campoAcesso) {
      campoAcesso.value = email; // já deixa o e-mail pronto no cartão de acesso
    }
    mostrarMensagem("sucesso", "Cadastro realizado, " + nome + "! Agora entre com seu e-mail e a senha demonstrativa.");
    atualizarResumo();
  }

  // mostra "Olá, Nome" no topo se já houver acesso feito
  function mostrarUsuarioNoTopo() {
    const usuarioMenu = document.getElementById("usuario-menu");
    try {
      const sessao = JSON.parse(localStorage.getItem("myabi_sessao"));
      if (!sessao || typeof sessao.email !== "string") return;
      const usuario = lerUsuarios().find(function (u) { return u.email === sessao.email; });
      if (usuario) {
        usuarioMenu.textContent = "Olá, " + usuario.nome;
        usuarioMenu.hidden = false;
      }
    } catch (erro) {
      // sem sessão válida: não mostra nada
    }
  }

  // ---------- eventos e inicialização ----------
  formCadastro.addEventListener("submit", tratarCadastro);

  document.getElementById("mostrar-cad-senha").addEventListener("change", function (evento) {
    document.getElementById("cad-senha").type = evento.target.checked ? "text" : "password";
  });

  atualizarResumo();
  mostrarUsuarioNoTopo();

})();