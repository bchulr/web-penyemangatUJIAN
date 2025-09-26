const tombol = document.getElementById('surprise-button');
const overlay = document.querySelector('.background-overlay');
const flowerContainer = document.getElementById('flower-container');
let flowerInterval = null;

// --- FUNGSI EFEK KEMBANG API (PERCIKAN CAHAYA) ---
function createFirework(x, y) {
    const numStars = 20;
    // Warna untuk percikan cahaya (Emas, Putih, Merah Jambu, Maroon)
    const colors = ['#ffd700', '#ffffff', '#ffb6c1', '#a52a2a']; 

    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('firework-star');

        star.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 100 + 50; 
        const endX = x + distance * Math.cos(angle);
        const endY = y + distance * Math.sin(angle);

        star.style.left = `${x}px`;
        star.style.top = `${y}px`;

        // Menggunakan properti CSS custom untuk animasi ledakan
        star.style.setProperty('--x-end', `${endX - x}px`);
        star.style.setProperty('--y-end', `${endY - y}px`);
        star.style.animationName = 'none';
        setTimeout(() => {
            star.style.animationName = 'explode';
        }, 10);

        overlay.appendChild(star);

        setTimeout(() => star.remove(), 1500);
    }
}

// --- FUNGSI EFEK BUNGA JATUH ---
function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');
    flower.innerHTML = '🌹'; // Simbol mawar

    // Posisi acak di lebar layar
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 8 + 6; // Durasi jatuh

    flower.style.left = `${startX}px`;
    flower.style.animationDuration = `${duration}s`;

    // Variabel untuk pergerakan horizontal acak (miring) dan rotasi saat jatuh
    flower.style.setProperty('--x-end', `${(Math.random() - 0.5) * 400}px`);
    flower.style.setProperty('--rot-end', `${Math.random() * 720 + 360}deg`);

    flowerContainer.appendChild(flower);

    setTimeout(() => flower.remove(), duration * 1000);
}


// --- FUNGSI UTAMA SAAT TOMBOL DIKLIK ---
tombol.addEventListener('click', function() {

    // Pastikan tombol hanya bisa diklik sekali saat efek sedang berjalan
    if (tombol.textContent.includes('Menampilkan Efek')) {
        return; 
    }

    // 1. Tampilkan Pesan Utama
    alert('SURPRISE! Semoga semua impianmu tercapai dan hari ini istimewa!');

    // 2. Aktifkan Efek Kembang Api/Percikan Cahaya di sekitar kartu
    const cardRect = document.querySelector('.birthday-card').getBoundingClientRect();
    const centerX = cardRect.left + cardRect.width / 2;
    const centerY = cardRect.top + cardRect.height / 2;

    // Tiga ledakan di posisi berbeda
    createFirework(centerX - 100, centerY - 150);
    setTimeout(() => createFirework(centerX + 150, centerY - 100), 400);
    setTimeout(() => createFirework(centerX, centerY + 200), 800);

    // 3. Aktifkan Efek Bunga Jatuh
    if (!flowerInterval) {
        flowerInterval = setInterval(createFlower, 300); // Buat bunga setiap 300ms

        // Hentikan efek bunga setelah 10 detik dan kembalikan teks tombol
        setTimeout(() => {
            clearInterval(flowerInterval);
            flowerInterval = null;
            tombol.textContent = 'Kejutan Sudah DIBUKA!';
        }, 10000); 
    }

    tombol.textContent = 'Menampilkan Efek...';
});