const ctx = document.getElementById('tempChart').getContext('2d');
const tempElement = document.getElementById("temp");
const umidadeElement = document.getElementById("umidade");
const recenteContainer = document.getElementById("recente");

const LIMITE_RECENTES = 7;

let temperaturaAtual = 28;
let umidadeAtual = 60;

let historico = [];

function formatarData(data) {
  const d = new Date(data);
  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const hora = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${dia}/${mes} ${hora}:${min}`;
}

/* ===== GRÁFICO COM 2 LINHAS ===== */
const grafico = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [
      {
        label: "Temperatura",
        data: [],
        tension: 0.4,
        fill: true,
        borderColor: '#ffffff',
        backgroundColor: 'rgba(255,255,255,0.1)',
        pointRadius: 4
      },
      {
        label: "Umidade",
        data: [],
        tension: 0.4,
        fill: false,
        borderColor: '#a855f7', // ROXO
        backgroundColor: 'rgba(168,85,247,0.2)',
        pointRadius: 4
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { display: false },
      y: {
        ticks: { color: '#ccc' },
        grid: { color: 'rgba(255,255,255,0.1)' }
      }
    }
  }
});

/* ===== ATUALIZA GRÁFICO ===== */
function atualizarGrafico() {
  const temps = [...historico.map(h => h.temp), temperaturaAtual];
  const umidades = [...historico.map(h => h.umidade), umidadeAtual];

  grafico.data.labels = temps.map((_, i) => i);

  grafico.data.datasets[0].data = temps;
  grafico.data.datasets[1].data = umidades;

  grafico.update();
}

/* ===== RECENTES ===== */
function atualizarRecentes() {
  recenteContainer.innerHTML = "";

  const lista = [...historico, {
    temp: temperaturaAtual,
    umidade: umidadeAtual,
    data: new Date()
  }].reverse();

  lista.forEach(item => {
    const div = document.createElement("div");
    div.className = "recent";

    div.innerHTML = `
      <div class="recent-data">${formatarData(item.data)}</div>
      <div class="recent-temp">${item.temp}°</div>
      <div class="recent-umidade">${item.umidade}%</div>
      <div class="recent-icon">☀️</div>
      <div class="recent-dot"></div>
    `;

    recenteContainer.appendChild(div);
  });
}

/* ===== UI ===== */
function atualizarUI() {
  tempElement.innerHTML = temperaturaAtual + "°";
  umidadeElement.innerHTML = "Umidade: " + umidadeAtual + "%";
  atualizarGrafico();
  atualizarRecentes();
}

atualizarUI();

/* ===== LOOP ===== */
setInterval(() => {

  historico.push({
    temp: temperaturaAtual,
    umidade: umidadeAtual,
    data: new Date()
  });

  if (historico.length >= LIMITE_RECENTES) {
    historico.shift();
  }

  temperaturaAtual = Math.floor(Math.random() * 5 + 25);
  umidadeAtual = Math.floor(Math.random() * 20 + 50);

  atualizarUI();

}, 4000);