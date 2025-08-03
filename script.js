let endTime;
let interval;

// placeholder for the sound
let timeUpSound = {
    play: function() { console.log("Sound would play here"); return Promise.resolve(); },
    pause: function() { console.log("Sound would pause here"); },
    loop: false,
    currentTime: 0
};

// Timer history array
let timerHistory = [];

let darkMode = false;

document.querySelector("#toggleDarkMode").onclick = toggleDarkMode;


function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    
    const button = document.querySelector("#toggleDarkMode");
    if (darkMode) {
        button.textContent = "Switch to light mode";

        localStorage.setItem('darkMode', 'true');
    } else {
        button.textContent = "Switch to dark mode";

        localStorage.setItem('darkMode', 'false');
    }
}

const savedDarkMode = localStorage.getItem('darkMode');
if (savedDarkMode === 'true') {
    darkMode = true;
    document.body.classList.add('dark-mode');
    document.querySelector("#toggleDarkMode").textContent = "Switch to light mode";
}

window.onload = () => {
    document.querySelector("#calculate").onclick = calculate;
    document.querySelector("#reset").onclick = reset;
    document.querySelector("#stop").onclick = stop;
    document.querySelector("#clearHistory").onclick = clearHistory;
    
// adding audio
    try {
        timeUpSound = new Audio('beep-beep-6151.mp3');
        timeUpSound.loop = true;
        console.log("Audio object created successfully.");
    } catch (err) {
        console.error("Audio creation failed:", err);
    }
    
    loadTimerHistory();
};

function calculate() {
    clearInterval(interval);
    
    const date = document.querySelector("#date").value;
    const time = document.querySelector("#time").value;
    
    if (!date || !time) {
        alert("Please enter both date and time!");
        return;
    }
    
    endTime = new Date(date + " " + time);
    

    if (isNaN(endTime.getTime())) {
        alert("Please enter a valid date and time!");
        return;
    }
    
    // adding timers to history
    addToHistory(date, time, endTime);
    
    interval = setInterval(() => calculateTime(endTime), 1000);
    // calculating time immediately
    calculateTime(endTime);
}

function calculateTime(endTime) {
    const now = new Date();
    const days = document.querySelector("#countDays");
    const hours = document.querySelector("#countHours");
    const minutes = document.querySelector("#countMinutes");
    const seconds = document.querySelector("#countSeconds");
    
    if (endTime > now) {
        const timeLeft = (endTime - now) / 1000;
        days.innerText = Math.floor(timeLeft / (24 * 60 * 60));
        hours.innerText = Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60));
        minutes.innerText = Math.floor((timeLeft % (60 * 60)) / 60);
        seconds.innerText = Math.floor(timeLeft % 60);
        
        // to stop flashing effect during countdown
        stopFlashEffect();
    } else {
        clearInterval(interval);
        days.innerText = 0;
        hours.innerText = 0;
        minutes.innerText = 0;
        seconds.innerText = 0;
        
        flashEffect();
        
        timeUpSound.play().catch((err) => {
            console.error("Sound playback failed:", err);
        });
        
        alert("Time is up!");
    }
}

function flashEffect() {
    const timeElements = document.querySelectorAll(".time");
    timeElements.forEach(el => {
        el.classList.add("flash");
    });
}

function stopFlashEffect() {
    const timeElements = document.querySelectorAll(".time");
    timeElements.forEach(el => {
        el.classList.remove("flash");
    });
}

function stop() {
    clearInterval(interval);
    stopSoundAndEffect();
}

function reset() {
    clearInterval(interval);
    document.querySelector("#countDays").innerText = 0;
    document.querySelector("#countHours").innerText = 0;
    document.querySelector("#countMinutes").innerText = 0;
    document.querySelector("#countSeconds").innerText = 0;
    stopSoundAndEffect();
}

function stopSoundAndEffect() {
    // Stop sound and reset playback
    timeUpSound.pause();
    timeUpSound.currentTime = 0;
    
    // Remove flashing effect
    stopFlashEffect();
}

// function for adding history
function addToHistory(date, time, endTimeObj) {
    const now = new Date();
    const historyItem = {
        id: Date.now(),
        date: date,
        time: time,
        endTime: endTimeObj.getTime(),
        createdAt: now.getTime(),
        description: formatDuration(endTimeObj - now)
    };
    
    timerHistory.unshift(historyItem);
    if (timerHistory.length > 10) {
        timerHistory.pop(); // Keeping only last 10 timers
    }
    
  
    localStorage.setItem('timerHistory', JSON.stringify(timerHistory));
    
   
    updateHistoryDisplay();
}

function formatDuration(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    
    let result = "";
    if (days > 0) result += `${days}d `;
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0) result += `${minutes}m`;
    if (result === "") result = "Less than 1 minute";
    
    return result.trim();
}

function formatDateTime(dateStr, timeStr) {
    const date = new Date(dateStr + " " + timeStr);
    return date.toLocaleString();
}

function loadTimerHistory() {
    const savedHistory = localStorage.getItem('timerHistory');
    if (savedHistory) {
        timerHistory = JSON.parse(savedHistory);
    }
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    if (!historyList) return;
    
    historyList.innerHTML = '';
    
    if (timerHistory.length === 0) {
        historyList.innerHTML = '<li class="no-history">No timer history yet</li>';
        return;
    }
    
    timerHistory.forEach(item => {
        const li = document.createElement('li');
        const targetTime = formatDateTime(item.date, item.time);
        li.innerHTML = `
            <div class="history-time">${targetTime}</div>
            <div class="history-duration">Duration: ${item.description}</div>
        `;
        historyList.appendChild(li);
    });
}

function clearHistory() {
    timerHistory = [];
    localStorage.removeItem('timerHistory');
    updateHistoryDisplay();
}