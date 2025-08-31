async function loadBreads() {
  try {
    const response = await fetch("http://localhost:8080/bakery/breads");
    const breadsData = await response.json();

    const container = document.getElementById("breads-container");
    container.innerHTML = "";

    breadsData.forEach(breadItem => {
      const breadCard = document.createElement("div");
      breadCard.className = "bread-card";

      breadCard.innerHTML = `
        <h2>${breadItem.name}</h2>
        <p>Tempo de preparo: ${breadItem.preparationTime} min</p>
        <div id="batches-${breadItem.id}">Carregando fornadas...</div>
      `;
      container.appendChild(breadCard);

  loadBatches(breadItem.id, breadItem.preparationTime, breadItem.color);
    });
  } catch (error) {
    console.error("Erro ao carregar pães:", error);
  }
}

async function loadBatches(breadId, preparationTime, breadColor) {
  try {
    const response = await fetch("http://localhost:8080/bakery/batches");
    const allBatches = await response.json();

  const breadBatches = allBatches
      .filter(batch => batch.breadId === breadId)
      .sort((a, b) => new Date(b.startTime) - new Date(a.startTime))
  .slice(0, 3);

    const container = document.getElementById(`batches-${breadId}`);
    container.innerHTML = "";

    if (breadBatches.length === 0) {
      container.innerHTML = "<p>Nenhuma fornada registrada.</p>";
      return;
    }

    breadBatches.forEach(batchItem => {
      const batchDiv = document.createElement("div");
      batchDiv.className = "batch-item";
      batchDiv.style.borderLeft = `10px solid ${breadColor}`;
      batchDiv.style.paddingLeft = "10px";
      batchDiv.style.marginBottom = "10px";

      const startTime = new Date(batchItem.startTime);
      const endTime = new Date(startTime.getTime() + preparationTime * 60000);
      const currentTime = new Date();

      if (currentTime < endTime) {
        batchDiv.innerHTML = `
          <p>Fornada iniciada em: ${startTime.toLocaleTimeString()}</p>
          <p class="countdown" id="timer-${batchItem.id}"></p>
        `;
        updateCountdown(batchItem.id, endTime);
        setInterval(() => updateCountdown(batchItem.id, endTime), 1000);
      } else {
        batchDiv.innerHTML = `
          <p>Fornada iniciada em: ${startTime.toLocaleTimeString()}</p>
          <p class="ready">✅ Pronto!</p>
        `;
      }

      container.appendChild(batchDiv);
    });

  } catch (error) {
    console.error("Erro ao carregar fornadas:", error);
  }
}

function updateCountdown(batchId, endTime) {
  const currentTime = new Date();
  const timeDifference = endTime - currentTime;

  const timerElement = document.getElementById(`timer-${batchId}`);
  if (!timerElement) return;

  if (timeDifference <= 0) {
    timerElement.innerText = "✅ Pronto!";
    timerElement.className = "ready";
    return;
  }

  const minutesLeft = Math.floor(timeDifference / 60000);
  const secondsLeft = Math.floor((timeDifference % 60000) / 1000);

  timerElement.innerText = `Faltam ${minutesLeft}m ${secondsLeft}s`;
}

document.addEventListener('DOMContentLoaded', loadBreads);
