// ===== DATA TRUTH & DARE =====
const truths = [
    "Ceritakan kebiasaan paling aneh yang kamu lakukan pas lagi sendirian di kamar?",
    "Siapa orang di ruangan ini yang paling malas kamu ajak jalan, dan apa alasannya?",
    "Apa hal paling memalukan yang pernah kamu lakukan demi menarik perhatian gebetan?",
    "Kapan terakhir kali kamu bohong ke orang tua dan bohong tentang apa?",
    "Siapa orang yang diam-diam sering kamu kepoin (stalking) di media sosial belakangan ini?",
    "Masalah terbesar yang pernah kamu hadapi?",
    "Kalau sehari berganti gender, apa yang ingin kamu lakukan?",
    "Lawan jenis yang saat ini intens berkomunikasi dengan kamu?",
    "Siapa First kiss kamu? , dan di mana kamu melakukan nya?",
    "Pernahkah kamu menjadi orang ketiga, berselingkuh, Di selingkuhi atau sengaja mendekati orang yang sudah punya pasangan?",
    "Apa fantasi paling liar atau aneh yang pernah kamu bayangkan tentang seseorang yang kamu kenal?",
    "Siapa orang yang paling ga kamu suka di sini?",
    "Hal paling nakal yang pernah kamu lakukan?",
    "Mantan terbaik dan terburuk? Siapa itu dan ceritakan alasan nya",
    "First date paling menyenangkan dan paling tidak menyenangkan?",
    "Apakah kamu rela berpindah agama/keyakinan demi orang yang kamu cintai? Alasan nya?",
    "Makanan termahal dan termurah yang pernah di rasakan?",
    "Barang Termahal yang pernah di beli?",
    "Sebutkan orang orang yang pernah kamu sukai",
    "kalau bisa main berdua dengan lawan jenis yang kamu kenal , kamu bakal pilih siapa dan kenapa pilih dia?",
    "Benda paling aneh yang pernah kamu beli?",
    "perbedaan mantan kamu dengan pacar atau gebetan kamu sekarang?",
    "Jika di ajak balikan oleh mantan , bagaimana respon kamu?",
    "adakah barang pemberian mantan yang masih kamu simpan? apa itu?",
    "penyesalan terbesar di hidupmu yang berhubungan dengan percintaan di hidupmu?",
    "kalau di dunia tidak ada lagi manusia , hanya tersisa orang di ruangan ini yang hidup , kamu pilih siapa untuk di jadikan pasangan?",
    "kebohongan terbesar terhadap orang tua?",
    "hal kamu suka dari mantan/gebetan?",
    "hal yang kamu ga suka dari mantan/gebetan?",
    "jika sedang mempunyai masalah , orang pertama di ruangan ini yang kamu jadikan tempat curhat?"
];

const dares = [
    "Ajak kenalan orang random",
    "Tunjukan foto mantan / gebetan yang masih kamu simpan (jika ada)",
    "Telfon / Vidio call mantan / Gebetan dan bilang kalau kamu kangen",
    "Posting foto wajah jelek di sosial media",
    "Tunjukin riwayat pencarian browser kamu",
    "Tunjukan chat terakhir dengan mantan / gebetan",
    "Ganti foto profile wa/ig mu dengan foto salah satu orang yang ada di sini selama 2 hari",
    "Makan garam/cabe/gula/ atau bumbu dapur lain nya",
    "Peluk orang yang ada di ruangan ini",
    "izinkan orang di sebelah mu mengirim pesan ke seseorang di kontak hp mu / followers sosial media,dari akun mu",
    "Tunjukan galery mu selama 2 menit",
    "Tunjukan teman satu kontak / followers sosial media yang menurut kamu paling cakep",
    "Like postingan gebetan kamu minimal 3 postingan",
    "nyanyikan salah satu lagu kemerdekaan dengan suara keras",
    "biarkan teman di ruangan ini merias wajah mu",
    "berdirilah dan menarikan tarian yang viral di sosial media saat ini",
    "berjalan lah seperti orang gila mengelilingi ruangan",
    "ngemis di sosmed kalo lagi butuh uang 100 rb",
    "Spill isi saldo rekening atau e wallet mu (minimal 3)",
    "bacakan chat terakhir dengan orang yang ada di ruangan ini",
    "ganti nada dering whatsapp jadi 'HIDUP JOKOWI!!!' selama 1 minggu",
    "Komen 'I love you prabowo dan tedy' di postingan Prabowo",
    "Foto bersama teman teman yang sedang bermain truth or dare dan posting di instagram",
    "berpose seperti hewan , dan izinkan teman kamu memposting nya di sosial media dengan caption : 'dijual dengan kandang nya'",
    "berpidato dan BERTERIAK HIDUP JOKOWIII!!!!",
    "Pilih seseorang di ruangan , dan umumkan di sosmed kalau kalian berpacaran",
    "sebutkan kesalahan paling memalukan , dan buat vidio klarifikasi nya si sosial media",
    "kirim chat ke grup keluarga atau kantor text nya 'sayang , aku udah di luar ya'",
    "Spill chat paling menggelikan",
    "Buatkan minum untuk orang di ruangan ini"
];

// ===== STATE =====
let players = [];
let currentPlayerIndex = 0;
let isGameStarted = false;
let skipRemaining = {};

// ===== DOM REFS =====
const playerNameInput = document.getElementById('playerName');
const addPlayerBtn = document.getElementById('addPlayerBtn');
const playerListEl = document.getElementById('playerList');
const playerCountEl = document.getElementById('playerCount');
const spinBtn = document.getElementById('spinBtn');
const spinResult = document.getElementById('spinResult');
const firstPlayerEl = document.getElementById('firstPlayer');
const gameArea = document.getElementById('gameArea');
const currentTurnEl = document.getElementById('currentTurn');
const skipRemainEl = document.getElementById('skipRemain');
const questionDisplay = document.getElementById('questionDisplay');
const truthBtn = document.getElementById('truthBtn');
const dareBtn = document.getElementById('dareBtn');
const skipBtn = document.getElementById('skipBtn');
const nextBtn = document.getElementById('nextBtn');
const resetGameBtn = document.getElementById('resetGameBtn');
const musicToggleBtn = document.getElementById('musicToggleBtn');
const bgMusic = document.getElementById('bgMusic');
const rulesSection = document.getElementById('rulesSection');
const playerSection = document.getElementById('playerSection');
const rulesToggleBtn = document.getElementById('rulesToggleBtn');
const rulesModal = document.getElementById('rulesModal');
const closeModalBtn = document.getElementById('closeModalBtn');

// ===== FUNGSI =====
function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function updatePlayerList() {
    if (players.length === 0) {
        playerListEl.innerHTML = '<span style="color:#94a3b8;">Belum ada pemain</span>';
    } else {
        playerListEl.innerHTML = players.map((name, i) =>
            `<span class="player-tag">
                ${name}
                <span class="remove-btn" data-index="${i}">✕</span>
            </span>`
        ).join('');

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.dataset.index);
                players.splice(idx, 1);
                delete skipRemaining[idx];
                const newSkip = {};
                players.forEach((_, i) => {
                    newSkip[i] = skipRemaining[i] !== undefined ? skipRemaining[i] : 5;
                });
                skipRemaining = newSkip;
                updatePlayerList();
                updateSpinButton();
                if (isGameStarted) resetGame();
            });
        });
    }
    playerCountEl.textContent = `Jumlah pemain: ${players.length} (minimal 2)`;
}

function updateSpinButton() {
    spinBtn.disabled = players.length < 2;
}

function addPlayer() {
    const name = playerNameInput.value.trim();
    if (!name) {
        alert('Masukkan nama pemain!');
        return;
    }
    if (players.includes(name)) {
        alert('Nama sudah ada!');
        return;
    }
    players.push(name);
    skipRemaining[players.length - 1] = 5;
    playerNameInput.value = '';
    updatePlayerList();
    updateSpinButton();
    if (isGameStarted) resetGame();
}

function spinPlayer() {
    if (players.length < 2) {
        alert('Minimal 2 pemain!');
        return;
    }

    spinBtn.disabled = true;
    spinBtn.textContent = '🔄 Memutar...';

    setTimeout(() => {
        currentPlayerIndex = Math.floor(Math.random() * players.length);
        const first = players[currentPlayerIndex];

        spinResult.style.display = 'block';
        firstPlayerEl.textContent = first;

        spinBtn.textContent = '🎰 SPIN UNTUK GILIRAN PERTAMA';
        spinBtn.disabled = false;

        // START GAME
        isGameStarted = true;
        gameArea.style.display = 'block';

        // SEMBUNYIKAN ATURAN & INPUT PEMAIN
        rulesSection.style.display = 'none';
        playerSection.style.display = 'none';
        spinBtn.style.display = 'none';
        spinResult.style.display = 'block';

        updateTurnDisplay();
        questionDisplay.textContent = 'Klik TRUTH atau DARE untuk mulai...';
        questionDisplay.className = 'placeholder';
        truthBtn.disabled = false;
        dareBtn.disabled = false;
        skipBtn.disabled = false;
        nextBtn.disabled = false;
    }, 1200);
}

function updateTurnDisplay() {
    currentTurnEl.textContent = players[currentPlayerIndex];
    const skipLeft = skipRemaining[currentPlayerIndex] ?? 5;
    skipRemainEl.textContent = skipLeft;
    skipBtn.disabled = skipLeft <= 0;
}

function showTruth() {
    if (!isGameStarted) return;
    const q = getRandomItem(truths);
    questionDisplay.textContent = `📝 ${q}`;
    questionDisplay.className = '';
}

function showDare() {
    if (!isGameStarted) return;
    const q = getRandomItem(dares);
    questionDisplay.textContent = `🔥 ${q}`;
    questionDisplay.className = '';
}

function handleSkip() {
    if (!isGameStarted) return;
    const currentSkip = skipRemaining[currentPlayerIndex] ?? 5;
    if (currentSkip <= 0) {
        alert('⚠️ Skip kamu sudah habis! Kamu tidak bisa skip lagi.');
        return;
    }

    skipRemaining[currentPlayerIndex] = currentSkip - 1;
    questionDisplay.textContent = `⏭️ SKIP! Berikan hukuman untuk ${players[currentPlayerIndex]} (push up, dll.)!`;
    questionDisplay.className = '';

    // LANGSUNG pindah ke pemain berikutnya
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    updateTurnDisplay();
    questionDisplay.textContent = 'Klik TRUTH atau DARE untuk mulai...';
    questionDisplay.className = 'placeholder';

    if (skipRemaining[currentPlayerIndex] <= 0) {
        skipBtn.disabled = true;
    }
}

function nextPlayer() {
    if (!isGameStarted) return;
    if (players.length === 0) return;
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    updateTurnDisplay();
    questionDisplay.textContent = 'Klik TRUTH atau DARE untuk mulai...';
    questionDisplay.className = 'placeholder';
}

function resetGame() {
    isGameStarted = false;
    gameArea.style.display = 'none';
    spinResult.style.display = 'none';
    spinBtn.style.display = 'block';
    spinBtn.textContent = '🎰 SPIN UNTUK GILIRAN PERTAMA';
    spinBtn.disabled = players.length < 2;

    // MUNCULKAN KEMBALI ATURAN & INPUT PEMAIN
    rulesSection.style.display = 'block';
    playerSection.style.display = 'block';

    currentPlayerIndex = 0;
    players.forEach((_, i) => { skipRemaining[i] = 5; });
    questionDisplay.textContent = '';
    truthBtn.disabled = true;
    dareBtn.disabled = true;
    skipBtn.disabled = true;
    nextBtn.disabled = true;
}

function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play().catch(() => {
            alert('Gagal memutar musik. Pastikan file music/background.mp3 ada!');
        });
        musicToggleBtn.textContent = '🔇 Musik OFF';
    } else {
        bgMusic.pause();
        musicToggleBtn.textContent = '🔊 Musik ON';
    }
}

function openRulesModal() {
    rulesModal.style.display = 'flex';
}

function closeRulesModal() {
    rulesModal.style.display = 'none';
}

// ===== EVENT =====
addPlayerBtn.addEventListener('click', addPlayer);
playerNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addPlayer();
});

spinBtn.addEventListener('click', spinPlayer);

truthBtn.addEventListener('click', showTruth);
dareBtn.addEventListener('click', showDare);
skipBtn.addEventListener('click', handleSkip);
nextBtn.addEventListener('click', nextPlayer);

resetGameBtn.addEventListener('click', resetGame);

musicToggleBtn.addEventListener('click', toggleMusic);

rulesToggleBtn.addEventListener('click', openRulesModal);
closeModalBtn.addEventListener('click', closeRulesModal);
window.addEventListener('click', (e) => {
    if (e.target === rulesModal) closeRulesModal();
});

// ===== INIT =====
updatePlayerList();
updateSpinButton();
truthBtn.disabled = true;
dareBtn.disabled = true;
skipBtn.disabled = true;
nextBtn.disabled = true;

console.log('🎲 Truth or Dare siap!');
console.log(`📝 ${truths.length} Truth, 🔥 ${dares.length} Dare`);