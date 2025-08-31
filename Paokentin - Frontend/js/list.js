async function carregarPaes() {
  try {
    const response = await fetch("http://localhost:8080/bakery/breads");
    if (!response.ok) throw new Error("Erro ao buscar pães");
    const breadsData = await response.json();

    const listContainer = document.getElementById("lista");
    listContainer.innerHTML = "";

    if (breadsData.length === 0) {
      listContainer.innerHTML = "<p>Nenhum pão cadastrado ainda.</p>";
    } else {
      breadsData.forEach(breadItem => {
        const breadDiv = document.createElement("div");
        breadDiv.className = "bread-item";
        breadDiv.style.borderLeft = `10px solid ${breadItem.color}`;
        
        breadDiv.innerHTML = `
          <h3>${breadItem.name}</h3>
          <p>${breadItem.description}</p>
          <p><b>Tempo:</b> ${breadItem.preparationTime} min</p>
          <p><b>ID:</b> ${breadItem.id}</p>
          <div class="bread-actions">
            <button onclick="deleteBread(${breadItem.id})" class="delete-btn-small">Excluir</button>
          </div>
        `;
        
        listContainer.appendChild(breadDiv);
      });
    }
  } catch (error) {
    document.getElementById("lista").innerHTML = "<p>Erro: " + error.message + "</p>";
  }
}

async function deleteBread(breadId) {
  if (!confirm('Tem certeza que deseja excluir este pão? Esta ação não pode ser desfeita.')) {
    return;
  }
  
  try {
    const response = await fetch(`http://localhost:8080/bakery/breads/${breadId}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      alert('Pão excluído com sucesso!');
      carregarPaes();
  carregarPaes();
    } else {
      alert('Erro ao excluir pão.');
    }
  } catch (error) {
    alert('Erro de conexão: ' + error.message);
  }
}

document.addEventListener('DOMContentLoaded', carregarPaes);
