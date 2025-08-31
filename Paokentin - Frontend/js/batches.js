async function loadBreads() {
  try {
    const response = await fetch("http://localhost:8080/bakery/breads");
    const breadsData = await response.json();

    const container = document.getElementById("botoes");
    container.innerHTML = "";

    breadsData.forEach(breadItem => {
      const breadButton = document.createElement("button");
      breadButton.className = "botao-pao";
      breadButton.style.backgroundColor = breadItem.color;
      breadButton.textContent = breadItem.name;
      breadButton.onclick = () => registerBatch(breadItem.id, breadItem.preparationTime);
      container.appendChild(breadButton);
    });
  } catch (error) {
    console.error("Erro ao carregar pães:", error);
  }
}

async function registerBatch(breadId, preparationTime) {
  try {
    const response = await fetch("http://localhost:8080/bakery/batches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ breadId, preparationTime: preparationTime })
    });

    if (response.ok) {
      alert("Fornada cadastrada com sucesso!");
    } else {
      alert("Erro ao cadastrar fornada.");
    }
  } catch (error) {
    console.error("Erro ao cadastrar fornada:", error);
  }
}

document.addEventListener('DOMContentLoaded', loadBreads);
document.addEventListener('DOMContentLoaded', loadBreads);
