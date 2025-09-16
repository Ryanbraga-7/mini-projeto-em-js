  
    const form = document.getElementById("meuFormulario");
    const lista = document.getElementById("dadosLista");
    const resetBtn = document.getElementById("resetBtn");

    
    form.addEventListener("submit", function(event) {
      event.preventDefault(); // impede o reload da página

      
      const usuario = document.getElementById("usuario").value.trim();
      const senha = document.getElementById("senha").value.trim();
      const telefone = document.getElementById("telefone").value.trim();
      const nascimento = document.getElementById("nascimento").value.trim();
      const email = document.getElementById("email").value.trim();

     
      if (!usuario || !senha || !telefone || !nascimento || !email) {
        console.error("⚠️ Todos os campos são obrigatórios!");
        return;
      }

     
      const novoItem = document.createElement("li");
      novoItem.textContent = `Usuário: ${usuario}, Telefone: ${telefone}, Nascimento: ${nascimento}, Email: ${email}`;
      lista.appendChild(novoItem);

      
      form.reset();
    });

    
    resetBtn.addEventListener("click", function() {
      lista.innerHTML = "";
    });
  