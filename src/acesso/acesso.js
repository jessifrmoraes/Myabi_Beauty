/* ==========================================================
   MYABI - acesso demonstrativo

   ATENÇÃO: este acesso é apenas uma simulação didática.
   A senha demonstrativa fica visível no código e NÃO deve
   ser usada em um site real.

   O bloco (function () { ... })(); mantém as variáveis deste
   arquivo separadas das do cadastro.js (mesma página).
   ========================================================== */

"use strict";

(function () {

  const CHAVE_USUARIOS = "myabi_usuarios"; // cadastros feitos no cartão de cadastro
  const CHAVE_SESSAO = "myabi_sessao";     // quem fez o acesso
  const SENHA_DEMO = "teste123";           // senha fictícia, igual para todos

  const formLogin = document.getElementById("form-login");
  const areaLogin = document.getElementById("area-login");
  const areaLogado = document.getElementById("area-logado");
  const msgLogin = document.getElementById("msg-login");
  const usuarioMenu = document.getElementById("usuario-menu");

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

  function lerSessao() {
    try {
      const bruto = localStorage.getItem(CHAVE_SESSAO);
      if (!bruto) return null;
      const sessao = JSON.parse(bruto);
      return sessao && typeof sessao.email === "string" ? sessao : null;
    } catch (erro) {
      return null;
    }
  }

  function salvarSessao(usuario) {
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify({ email: usuario.email }));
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
    formLogin.querySelectorAll(".campo").forEach(function (campo) {
      campo.classList.remove("campo--erro");
    });
    formLogin.querySelectorAll("input").forEach(function (input) {
      input.removeAttribute("aria-invalid");
    });
    formLogin.querySelectorAll(".campo__erro").forEach(function (erro) {
      erro.textContent = "";
    });
  }

  function mostrarMensagem(tipo, texto) {
    msgLogin.textContent = texto;
    msgLogin.className = "mensagem mensagem--" + tipo;
    msgLogin.hidden = false;
  }

  function esconderMensagem() {
    msgLogin.textContent = "";
    msgLogin.hidden = true;
  }

  // ---------- acesso ----------
  function tratarLogin(evento) {
    evento.preventDefault();
    limparErros();
    esconderMensagem();

    const email = normalizarEmail(document.getElementById("log-email").value);
    const senha = document.getElementById("log-senha").value;
    let valido = true;

    if (email === "") {
      mostrarErroCampo("log-email", "Informe o e-mail cadastrado.");
      valido = false;
    } else if (!emailValido(email)) {
      mostrarErroCampo("log-email", "Digite um e-mail válido, como ana@email.com.");
      valido = false;
    }

    if (senha === "") {
      mostrarErroCampo("log-senha", "Informe a senha.");
      valido = false;
    }

    if (!valido) {
      mostrarMensagem("erro", "Preencha e-mail e senha para entrar.");
      return;
    }

    const usuario = lerUsuarios().find(function (u) { return u.email === email; });

    if (!usuario) {
      mostrarErroCampo("log-email", "E-mail não cadastrado.");
      mostrarMensagem("erro", "Não encontramos esse e-mail. Faça seu cadastro primeiro.");
      return;
    }

    if (senha !== SENHA_DEMO) {
      mostrarErroCampo("log-senha", "Senha incorreta.");
      mostrarMensagem("erro", "Senha incorreta. Use a senha demonstrativa indicada abaixo.");
      return;
    }

    salvarSessao(usuario);
    formLogin.reset();
    atualizarTela();
  }

  function sair() {
    localStorage.removeItem(CHAVE_SESSAO); // remove só a chave do projeto
    esconderMensagem();
    atualizarTela();
  }

  // ---------- alterna entre "formulário" e "área logada" ----------
  function atualizarTela() {
    const sessao = lerSessao();
    let usuario = null;

    if (sessao) {
      usuario = lerUsuarios().find(function (u) { return u.email === sessao.email; }) || null;
      if (!usuario) {
        localStorage.removeItem(CHAVE_SESSAO); // sessão de um cadastro que não existe mais
      }
    }

    if (usuario) {
      document.getElementById("nome-logado").textContent = usuario.nome;
      document.getElementById("email-logado").textContent = usuario.email;
      usuarioMenu.textContent = "Olá, " + usuario.nome;
      usuarioMenu.hidden = false;
      areaLogin.hidden = true;
      areaLogado.hidden = false;
    } else {
      usuarioMenu.textContent = "";
      usuarioMenu.hidden = true;
      areaLogado.hidden = true;
      areaLogin.hidden = false;
    }
  }

  // ---------- eventos e inicialização ----------
  formLogin.addEventListener("submit", tratarLogin);
  document.getElementById("botao-sair").addEventListener("click", sair);

  document.getElementById("mostrar-log-senha").addEventListener("change", function (evento) {
    document.getElementById("log-senha").type = evento.target.checked ? "text" : "password";
  });

  atualizarTela();

})();