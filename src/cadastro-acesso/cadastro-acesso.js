/* ==========================================================
   1. DADOS COMPARTILHADOS
   ========================================================== */

var CHAVE_USUARIOS = "myabi_usuarios"; // lista de cadastros no localStorage
var CHAVE_SESSAO = "myabi_sessao";     // quem fez o acesso
var SENHA_DEMO = "teste123";           // senha fictícia, igual para todos

// Lê a lista de usuários salva no localStorage.
// (Usada pelo cadastro e pelo acesso: as duas partes trabalham com a mesma lista.)
function lerUsuarios() {
  var texto = localStorage.getItem(CHAVE_USUARIOS);
  if (texto == null) {
    return []; // primeiro acesso: ainda não há cadastros
  }
  try {
    var lista = JSON.parse(texto);
    if (typeof lista.length != "number") {
      return [];
    }
    return lista;
  } catch (erro) {
    return []; // texto inválido no localStorage: começa com a lista vazia
  }
}


/* ==========================================================
   2. CADASTRO
   ========================================================== */

// Mostra quantos cadastros existem e quem foi o último
function atualizarResumo() {
  var usuarios = lerUsuarios();
  var resumo = document.getElementById("resumoCadastros");

  if (usuarios.length == 0) {
    resumo.textContent = "Nenhum cadastro salvo neste navegador ainda.";
  } else {
    var ultimo = usuarios[usuarios.length - 1];
    var palavra = usuarios.length == 1 ? "cadastro salvo" : "cadastros salvos";
    resumo.textContent = usuarios.length + " " + palavra + " neste navegador. Último: " + ultimo.nome + ".";
  }
}

// Mostra a mensagem do cadastro (erro = true deixa a caixa rosada)
// textContent: o que o usuário digitou aparece como texto, nunca como HTML
function mostrarMsgCadastro(texto, erro) {
  var msg = document.getElementById("msgCadastro");
  msg.textContent = texto;
  msg.style.display = "block";
  if (erro) {
    msg.style.color = "#F7E9E6";
    msg.style.backgroundColor = "#6B3F46";
    msg.style.borderColor = "#C98E8E";
  } else {
    msg.style.color = "#F8F5EF";
    msg.style.backgroundColor = "#8C6A53";
    msg.style.borderColor = "#D4AF93";
  }
}

// Mostrar / ocultar a senha do cadastro
function mostrarSenhaCadastro() {
  var campo = document.getElementById("senhaCad");
  var caixa = document.getElementById("verSenhaCad");
  if (caixa.checked) {
    campo.type = "text";
  } else {
    campo.type = "password";
  }
}

// Limpa o formulário depois de cadastrar
function limparCadastro() {
  document.forms["formCadastro"]["nome"].value = "";
  document.forms["formCadastro"]["email"].value = "";
  document.forms["formCadastro"]["senha"].value = "";
  document.getElementById("verSenhaCad").checked = false;
  document.getElementById("senhaCad").type = "password";
}

// Chamada pelo onsubmit do formulário de cadastro
function cadastrar() {
  document.getElementById("msgCadastro").style.display = "none";

  try {
    var nome = document.forms["formCadastro"]["nome"].value.trim();
    var email = document.forms["formCadastro"]["email"].value.trim().toLowerCase();
    var senha = document.forms["formCadastro"]["senha"].value;

    // --- nome ---
    if (nome == "") {
      document.forms["formCadastro"]["nome"].focus();
      throw "Informe seu nome.";
    }
    if (nome.length < 3) {
      document.forms["formCadastro"]["nome"].focus();
      throw "O nome deve ter pelo menos 3 letras.";
    }

    // --- e-mail (mesma verificação do exemplo da aula) ---
    if (email == "") {
      document.forms["formCadastro"]["email"].focus();
      throw "Informe seu e-mail.";
    }
    var atpos = email.indexOf("@");
    var dotpos = email.lastIndexOf(".");
    if (atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= email.length ||
        email.indexOf("@") != email.lastIndexOf("@") || email.indexOf(" ") != -1) {
      document.forms["formCadastro"]["email"].focus();
      throw "Digite um e-mail válido, como ana@email.com.";
    }

    // --- senha demonstrativa ---
    if (senha == "") {
      document.forms["formCadastro"]["senha"].focus();
      throw "Informe a senha.";
    }
    if (senha != SENHA_DEMO) {
      document.forms["formCadastro"]["senha"].focus();
      throw "Use a senha demonstrativa indicada abaixo (teste123).";
    }

    // --- e-mail repetido? ---
    var usuarios = lerUsuarios();
    for (var i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email == email) {
        throw "Este e-mail já está cadastrado. Use a área de acesso.";
      }
    }

    // --- salvar (a senha não é guardada) ---
    var novo = { id: usuarios.length + 1, nome: nome, email: email };
    usuarios.push(novo);
    localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));

    limparCadastro();
    document.getElementById("emailLogin").value = email; // já deixa o e-mail pronto no acesso
    mostrarMsgCadastro("Cadastro realizado, " + nome + "! Agora entre com seu e-mail e a senha demonstrativa.", false);
    atualizarResumo();

  } catch (erro) {
    mostrarMsgCadastro("Erro: " + erro, true);
  }

  // false = não envia o formulário (não existe servidor neste trabalho)
  return false;
}


/* ==========================================================
   3. ACESSO
   ========================================================== */

// Lê quem está com o acesso feito (ou null)
function lerSessao() {
  var texto = localStorage.getItem(CHAVE_SESSAO);
  if (texto == null) {
    return null;
  }
  try {
    var sessao = JSON.parse(texto);
    if (typeof sessao.email != "string") {
      return null;
    }
    return sessao;
  } catch (erro) {
    return null;
  }
}

// Mostra a mensagem do acesso (erro = true deixa a caixa rosada)
function mostrarMsgLogin(texto, erro) {
  var msg = document.getElementById("msgLogin");
  msg.textContent = texto;
  msg.style.display = "block";
  if (erro) {
    msg.style.color = "#F7E9E6";
    msg.style.backgroundColor = "#6B3F46";
    msg.style.borderColor = "#C98E8E";
  } else {
    msg.style.color = "#F8F5EF";
    msg.style.backgroundColor = "#8C6A53";
    msg.style.borderColor = "#D4AF93";
  }
}

// Mostrar / ocultar a senha do acesso
function mostrarSenhaAcesso() {
  var campo = document.getElementById("senhaLogin");
  var caixa = document.getElementById("verSenhaLogin");
  if (caixa.checked) {
    campo.type = "text";
  } else {
    campo.type = "password";
  }
}

// Limpa o formulário de acesso
function limparLogin() {
  document.forms["formLogin"]["email"].value = "";
  document.forms["formLogin"]["senha"].value = "";
  document.getElementById("verSenhaLogin").checked = false;
  document.getElementById("senhaLogin").type = "password";
}

// Troca entre o formulário de acesso e a área "Acesso realizado"
function atualizarTela() {
  var sessao = lerSessao();
  var usuario = null;

  if (sessao != null) {
    var usuarios = lerUsuarios();
    for (var i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email == sessao.email) {
        usuario = usuarios[i];
      }
    }
    if (usuario == null) {
      localStorage.removeItem(CHAVE_SESSAO); // sessão de um cadastro que não existe mais
    }
  }

  if (usuario != null) {
    document.getElementById("nomeLogado").textContent = usuario.nome;
    document.getElementById("emailLogado").textContent = usuario.email;
    document.getElementById("usuarioMenu").textContent = "Olá, " + usuario.nome;
    document.getElementById("usuarioMenu").style.display = "inline-block";
    document.getElementById("areaLogin").style.display = "none";
    document.getElementById("areaLogado").style.display = "block";
  } else {
    document.getElementById("usuarioMenu").textContent = "";
    document.getElementById("usuarioMenu").style.display = "none";
    document.getElementById("areaLogado").style.display = "none";
    document.getElementById("areaLogin").style.display = "block";
  }
}

// Chamada pelo onsubmit do formulário de acesso
function entrar() {
  document.getElementById("msgLogin").style.display = "none";

  try {
    var email = document.forms["formLogin"]["email"].value.trim().toLowerCase();
    var senha = document.forms["formLogin"]["senha"].value;

    // --- e-mail (mesma verificação do exemplo da aula) ---
    if (email == "") {
      document.forms["formLogin"]["email"].focus();
      throw "Informe o e-mail cadastrado.";
    }
    var atpos = email.indexOf("@");
    var dotpos = email.lastIndexOf(".");
    if (atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= email.length ||
        email.indexOf("@") != email.lastIndexOf("@") || email.indexOf(" ") != -1) {
      document.forms["formLogin"]["email"].focus();
      throw "Digite um e-mail válido, como ana@email.com.";
    }

    // --- senha ---
    if (senha == "") {
      document.forms["formLogin"]["senha"].focus();
      throw "Informe a senha.";
    }

    // --- procura o e-mail entre os cadastrados ---
    var usuarios = lerUsuarios();
    var usuario = null;
    for (var i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email == email) {
        usuario = usuarios[i];
      }
    }
    if (usuario == null) {
      throw "E-mail não cadastrado. Faça seu cadastro primeiro.";
    }
    if (senha != SENHA_DEMO) {
      throw "Senha incorreta. Use a senha demonstrativa indicada abaixo.";
    }

    // --- acesso liberado: guarda só o e-mail (nunca a senha) ---
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify({ email: usuario.email }));
    limparLogin();
    atualizarTela();

  } catch (erro) {
    mostrarMsgLogin("Erro: " + erro, true);
  }

  // false = não envia o formulário (não existe servidor neste trabalho)
  return false;
}

// Botão Sair
function sair() {
  localStorage.removeItem(CHAVE_SESSAO); // remove só a chave do projeto
  document.getElementById("msgLogin").style.display = "none";
  atualizarTela();
}


/* ==========================================================
   INÍCIO: o que roda quando a página abre
   ========================================================== */

atualizarResumo(); // cadastro: mostra quantos cadastros existem
atualizarTela();   // acesso: mostra o formulário ou "Acesso realizado"