const colors = ['#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff'];
const moodCounts = { "😊": 0, "😴": 0, "🔥": 0, "☁️": 0 };

function addNote() {
    const input = document.getElementById('note-input');
    const moodInput = document.querySelector('input[name="mood"]:checked');
    const grid = document.getElementById('notes-grid');
    
    if (input.value.trim() === "") return;
    const moodSelected = moodInput.value;

    // Update Statistik Mood
    moodCounts[moodSelected]++;
    updateStats();

    // Buat elemen card
    const card = document.createElement('div');
    card.className = 'note-card';
    
    // Pilih warna random
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    card.style.backgroundColor = randomColor;

    // Berikan kemiringan acak (-5 sampai 5 derajat)
    const randomRotate = (Math.random() * 10 - 5).toFixed(1);
    card.style.transform = `rotate(${randomRotate}deg)`;

    const date = new Date().toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit', weekday: 'short', month: 'short', day: 'numeric' });

    card.innerHTML = `
        <div>
            <span class="mood-display">${moodSelected}</span>
            <p>${input.value}</p>
        </div>
        <div>
            <div class="note-date">${date}</div>
            <button class="delete-btn" onclick="removeNote(this, '${moodSelected}')">✕</button>
        </div>
    `;

    grid.appendChild(card);
    input.value = ""; // Reset input
}

function removeNote(btn, mood) {
    // Parent card is now two divs deeper, we need parents parent parent
    const card = btn.parentElement.parentElement;
    
    if (confirm('Hapus memori ini?')) {
        moodCounts[mood]--;
        updateStats();
        card.remove();
    }
}

function updateStats() {
    document.getElementById('count-happy').innerText = moodCounts["😊"];
    document.getElementById('count-tired').innerText = moodCounts["😴"];
    document.getElementById('count-prod').innerText = moodCounts["🔥"];
    document.getElementById('count-sad').innerText = moodCounts["☁️"];
}

// Fungsi Pindah Tab
function openTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Fungsi Gratitude Jar
function addGratitude() {
    const input = document.getElementById('gratitude-input');
    const jar = document.getElementById('jar');

    if (input.value.trim() === "") return;

    // Buat partikel cahaya
    const particle = document.createElement('div');
    particle.className = 'light-particle';
    
    // Posisi acak di dalam jar
    particle.style.left = Math.random() * 170 + 'px';
    particle.style.bottom = Math.random() * 220 + 'px';
    
    jar.appendChild(particle);

    // Kasih feedback confetti kecil
    confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#fdffb6', '#ffd6a5']
    });

    alert(`Tersimpan: "${input.value}" ✨`);
    input.value = "";
}

// Logika Timer Focus
let timerInterval;
let timeLeft = 10 * 60;
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer').innerText = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function toggleTimer() {
    const btn = document.getElementById('start-btn');
    if (isRunning) {
        clearInterval(timerInterval);
        btn.innerText = "Lanjut Fokus 🚀";
    } else {
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                alert("Waktu fokus habis! Istirahat sebentar ya ✨");
                resetTimer();
            }
        }, 1000);
        btn.innerText = "Berhenti Sejenak ⏸️";
    }
    isRunning = !isRunning;
}

function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 10 * 60;
    isRunning = false;
    updateTimerDisplay();
    document.getElementById('start-btn').innerText = "Mulai Fokus 🚀";
}

// Logika Ambient Sound (Mockup)
function playAmbient(type) {
    if (type === 'off') {
        alert("Suara dimatikan 🔇");
    } else {
        alert(`Memutar suasana ${type}... 🎧 (Gunakan file audio asli untuk versi pro!)`);
    }
}

const stressTips = [
    "Coba teknik pernapasan 4-7-8: Hirup 4 detik, tahan 7 detik, buang 8 detik. 🌬️",
    "Berdiri dan regangkan badan selama 2 menit. Otot kaku bikin otak stres loh! 🧘",
    "Minum segelas air putih dingin. Hidrasi itu kunci fokus! 💧",
    "Jauhi layar (HP/Laptop) selama 5 menit dan lihat ke arah jendela. 🪟",
    "Dengerin satu lagu favorit kamu sampai habis tanpa multitasking. 🎵",
    "Tuliskan satu hal yang paling bikin kamu pusing sekarang, lalu coret-coret kertasnya! ✍️",
    "Rapikan meja kerjamu sedikit saja. Lingkungan rapi bikin pikiran tenang. ✨",
    "Kalau lagi stuck di error kodingan, tinggalin dulu. Solusi biasanya dateng pas lagi nggak dipikirin. 💻"
];

function getStressTip() {
    const tipElement = document.getElementById('stress-tip');
    const container = document.querySelector('.tip-box');
    
    // Efek transisi sederhana
    tipElement.style.opacity = 0;
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * stressTips.length);
        tipElement.innerText = stressTips[randomIndex];
        tipElement.style.opacity = 1;
        
        // Kasih sedikit warna background acak yang soft tiap ganti tips
        const softColors = ['#f0f7ff', '#fff0f5', '#f5fff0', '#fffaf0'];
        container.style.backgroundColor = softColors[Math.floor(Math.random() * softColors.length)];
    }, 300);

    // Kasih feedback confetti kecil biar user merasa diapresiasi
    confetti({
        particleCount: 20,
        spread: 30,
        origin: { y: 0.9 },
        colors: ['#bdb2ff', '#9bf6ff']
    });
}

let currentWater = 0;
const targetWater = 2000;

function addWater(amount) {
    if (currentWater < targetWater) {
        currentWater += amount;
        if (currentWater > targetWater) currentWater = targetWater;
        updateWaterUI();
    }
}

function resetWater() {
    if(confirm('Reset hitungan minum hari ini?')) {
        currentWater = 0;
        updateWaterUI();
    }
}

function updateWaterUI() {
    const percentage = (currentWater / targetWater) * 100;
    const bar = document.getElementById('water-progress');
    const status = document.getElementById('water-status');
    
    bar.style.width = percentage + '%';
    bar.innerText = Math.round(percentage) + '%';
    
    if (percentage >= 100) {
        status.innerText = "Target tercapai! Kamu terhidrasi dengan baik 🥳💧";
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.8 } });
    } else {
        status.innerText = `Sudah minum ${currentWater}ml. Semangat!`;
    }
}

let currentXP = 0; // Pastikan variabel ini ada di paling atas file

function addQuest() {
    const input = document.getElementById('quest-input');
    const list = document.getElementById('quest-list');
    
    if (input.value.trim() === "") return;

    const li = document.createElement('li');
    li.className = 'quest-item';
    li.innerHTML = `
        <span>${input.value}</span>
        <button onclick="completeQuest(this)" style="background:none; border:none; cursor:pointer; font-size: 1.2rem;">✅</button>
    `;

    list.appendChild(li);
    input.value = "";
}

function completeQuest(btn) {
    const item = btn.parentElement;
    
    // Cek agar XP tidak bertambah dua kali untuk quest yang sama
    if (!item.classList.contains('completed')) {
        item.classList.add('completed');
        btn.style.display = 'none'; // Sembunyikan tombol ceklis
        
        // Menambah XP (Misal: 20 XP per tugas)
        currentXP += 20; 
        
        // Batasi agar tidak lebih dari 100
        if (currentXP > 100) currentXP = 100;
        
        // PANGGIL FUNGSI INI AGAR BAR NYA BERGERAK
        updateXPUI();
        
        // Efek Confetti biar seru (opsional)
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 70,
                spread: 70,
                origin: { y: 0.8 }
            });
        }
    }
}

function updateXPUI() {
    const fill = document.getElementById('xp-fill');
    const text = document.getElementById('xp-text');
    
    // Pastikan elemen ini ada di HTML kamu
    if (fill && text) {
        fill.style.width = currentXP + '%';
        text.innerText = `${currentXP}/100 XP`;
        
        if (currentXP >= 100) {
            text.innerText = "MAX LEVEL! 🔥";
            text.style.color = "#ff4d4d";
        }
    }
}

// Tambah dengan tombol Enter
document.getElementById('note-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addNote();
    }
});