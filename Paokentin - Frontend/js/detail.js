

let currentBreadId = null;

async function loadBreadDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  currentBreadId = urlParams.get('id');
  
  if (!currentBreadId) {
    document.getElementById('bread-details').innerHTML = '<p>ID do pão não encontrado.</p>';
    return;
  }

  try {
    const response = await fetch(`http://localhost:8080/bakery/breads/${currentBreadId}`);
    if (!response.ok) throw new Error('Pão não encontrado');
    
    const breadData = await response.json();
    displayBreadDetails(breadData);
    
  } catch (error) {
    document.getElementById('bread-details').innerHTML = `<p>Erro: ${error.message}</p>`;
  }
}

function displayBreadDetails(breadData) {
  const container = document.getElementById('bread-details');
  
  container.innerHTML = `
    <div class="bread-detail-card" style="border-left-color: ${breadData.color};">
      <h1 class="bread-name">${breadData.name}</h1>
      
      <div class="bread-description">
        ${breadData.description}
      </div>
      
      <div class="bread-info">
        <strong>Tempo de Preparo:</strong> ${breadData.preparationTime} minutos
      </div>
      
      <div class="bread-info">
        <strong>Cor Identificadora:</strong> 
        <span style="display: inline-block; width: 30px; height: 20px; background-color: ${breadData.color}; border: 1px solid #ccc; margin-left: 10px; border-radius: 4px;"></span>
        ${breadData.color}
      </div>
      
      <div class="bread-info">
        <strong>ID:</strong> ${breadData.id}
      </div>
    </div>
  `;
  document.getElementById('delete-btn').style.display = 'inline-block';
  document.getElementById('delete-btn').className = 'delete-btn';
}

async function deleteBread() {
  if (!confirm('Tem certeza que deseja excluir este pão? Esta ação não pode ser desfeita.')) {
    return;
  }
  
  try {
    const response = await fetch(`http://localhost:8080/bakery/breads/${currentBreadId}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      alert('Pão excluído com sucesso!');
      window.location.href = 'list.html';
    } else {
      alert('Erro ao excluir pão.');
    }
  } catch (error) {
    alert('Erro de conexão: ' + error.message);
  }
}

document.addEventListener('DOMContentLoaded', loadBreadDetails);
