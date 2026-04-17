const USER = "admin";
  const PASS = "1234";

  function entrar() {

    const usuario = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (usuario === USER && senha === PASS) {
      localStorage.setItem("logado", "true");

      window.location.href = "pagina.html";
    } else {
      alert("Usuário ou senha inválidos");
    }
  }