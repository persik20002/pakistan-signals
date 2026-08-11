const gameButtons = document.querySelectorAll('.game-btn');
const startBtn = document.getElementById('startBtn');
const depositBtn = document.getElementById('depositBtn');
const resultDiv = document.getElementById('result');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const accountInput = document.getElementById('accountId');

// Диапазон ID для доступа
const minId = 1760000000;
const maxId = 1900000000;

let currentGame = 'aviator';

function checkAccess() {
  const accountId = parseInt(accountInput.value.trim());
  
  if (isNaN(accountId) || accountId < minId || accountId > maxId) {
    showDepositMessage();
    return false;
  }
  return true;
}

function showDepositMessage() {
  resultDiv.innerHTML = `
    <div style="text-align: center; padding: 25px 15px;">
      <span style="color: #ef4444; font-size: 20px;">❌ Access Denied</span><br><br>
      <span style="color: #fbbf24; font-size: 16.5px; line-height: 1.5;">
        Top up your deposit to receive an ID
      </span><br><br>
      <button onclick="document.getElementById('depositBtn').click()" 
              style="padding: 12px 28px; background: linear-gradient(90deg, #3b82f6, #06b6d4); 
                     color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer;">
        💰 Top Up Deposit
      </button>
    </div>
  `;
  resultDiv.style.display = 'block';
}

gameButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (!checkAccess()) return;
    
    gameButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentGame = btn.dataset.game;
    resultDiv.style.display = 'none';
    progressContainer.style.display = 'none';
  });
});

startBtn.addEventListener('click', () => {
  if (!checkAccess()) return;

  const accountId = accountInput.value.trim();
  // Проверка на ровно 10 цифр
  if (accountId.length !== 10) {
    alert('Введите ровно 10 цифр Account ID!');
    return;
  }

  startLoading();
});

depositBtn.addEventListener('click', () => {
  window.open('https://reffpa.com/L?tag=d_5238530m_97c_&site=5238530&ad=97&r=registration', '_blank');
});

function startLoading() {
  resultDiv.style.display = 'none';
  progressContainer.style.display = 'block';
  progressBar.style.width = '0%';
  startBtn.disabled = true;
  startBtn.innerHTML = 'Processing...';
  startBtn.style.background = 'linear-gradient(90deg, #64748b, #475569)';
  setTimeout(() => { progressBar.style.width = '100%'; }, 50);
  setTimeout(() => { showResult(); resetButton(); }, 1700);
}

function resetButton() {
  startBtn.disabled = false;
  startBtn.innerHTML = 'Start';
  startBtn.style.background = 'linear-gradient(90deg, #f59e0b, #22c55e)';
  progressContainer.style.display = 'none';
}

function showResult() {
  resultDiv.innerHTML = '';
  resultDiv.style.display = 'block';
  const now = new Date();
  const timeString = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  if (currentGame === 'penalty') {
    const directions = ["Top Left", "Top Right", "Bottom Left", "Bottom Right", "Center"];
    const randomDirection = directions[Math.floor(Math.random() * directions.length)];
    resultDiv.innerHTML = `<div style="text-align: center;"><span style="color: #f87171;">🎯 [${timeString}] Penalty</span><br><br><span style="font-size: 22px; font-weight: 700; color: #eab308;">${randomDirection}</span></div>`;
  } else if (currentGame === 'aviator') {
    const multiplier = (1.2 + Math.random() * 4).toFixed(2);
    resultDiv.innerHTML = `<div style="text-align: center;"><span style="color: #60a5fa;">✈️ [${timeString}] Aviator</span><br><br><span style="font-size: 26px; font-weight: 700; color: #22c55e;">x${multiplier}</span></div>`;
  } else if (currentGame === 'mines') {
    resultDiv.innerHTML = `<div><span style="color: #a5b4fc;">💎 [${timeString}] Mines</span><br><span style="color: #eab308; font-size: 15px;">Safe moves generated</span><div class="mines-grid" id="minesGrid"></div></div>`;
    const grid = document.getElementById('minesGrid');
    for (let i = 0; i < 25; i++) {
      const cell = document.createElement('div');
      cell.className = 'mine-cell';
      grid.appendChild(cell);
    }
    let minesPlaced = 0;
    const cells = document.querySelectorAll('.mine-cell');
    while (minesPlaced < 5) {
      const randomIndex = Math.floor(Math.random() * 25);
      if (!cells[randomIndex].classList.contains('mine')) {
        cells[randomIndex].classList.add('mine');
        cells[randomIndex].innerHTML = '💣';
        minesPlaced++;
      }
    }
  }
}
