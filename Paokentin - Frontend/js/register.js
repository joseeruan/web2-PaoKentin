async function cadastrar() {
  const breadName = document.getElementById("nome").value;
  const breadDescription = document.getElementById("descricao").value;
  const preparationTime = document.getElementById("tempo").value;
  const breadColor = document.getElementById("cor").value;

  if (!breadName || !breadDescription || !preparationTime) {
    alert("Preencha todos os campos!");
    return;
  }

  const newBread = {
    name: breadName,
    description: breadDescription,
    preparationTime: parseInt(preparationTime),
    color: breadColor
  };

  try {
    const response = await fetch("http://localhost:8080/bakery/breads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBread)
    });

    if (response.ok) {
      alert("Pão cadastrado com sucesso!");
      window.location.href = "list.html";
    } else {
      alert("Erro ao cadastrar pão.");
    }
  } catch (error) {
    alert("Erro de conexão com API: " + error);
  }
}
