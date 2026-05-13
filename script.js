let timer;
let timeLeft = 25 * 60; // 25 minutos em segundos
let isRunning = false;

const display = document.getElementById('timer');

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    display.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function start() {
    if (isRunning) return; // Impede de criar vários timers simultâneos
    
    isRunning = true;
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timer);
            isRunning = false;
            alert("Tempo esgotado! Hora de uma pausa.");
        }
    }, 1000);
}

function pause() {
    clearInterval(timer);
    isRunning = false;
}

function reset() {
    pause();
    timeLeft = 25 * 60;
    updateDisplay();
}

// Inicializa o display
updateDisplay();