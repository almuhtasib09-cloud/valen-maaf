// Ambil elemen-elemen dari HTML
const apologyCard = document.getElementById('apologyCard');
const apologyText = document.getElementById('apologyText');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const popup = document.getElementById('popup');
const heartsContainer = document.getElementById('hearts');
const popupTitle = document.getElementById('popupTitle');
const popupMsg = document.getElementById('popupMsg');

// Set nama default
const nickname = 'Valencia';

let noScale = 1.0;
let yesScale = 1.0;

// Langsung tampilkan kartu permintaan maaf
document.addEventListener('DOMContentLoaded', () => {
  // tampilkan elemen apologyCard
  apologyCard.style.display = 'block';

  const apologyTitle = apologyCard.querySelector('h1');
  apologyTitle.textContent = `${nickname.toLowerCase()}, aku minta maaf 🥺💖`;

  apologyText.innerHTML = `Aku gak bermaksud bikin kamu kesel.<br>Maafin aku, ya? 😢`;
});

// Efek tombol "Enggak" makin kecil dan "Maafin" makin besar
noBtn.addEventListener('click', () => {
  noScale -= 0.1;
  if (noScale < 0.3) noScale = 0.3;
  yesScale += 0.1;
  if (yesScale > 1.8) yesScale = 1.8;
  noBtn.style.transform = `scale(${noScale})`;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// Efek tombol "Maafin"
yesBtn.addEventListener('click', () => {
  popup.classList.add('active');
  popupTitle.textContent = `Makasih ya, ${nickname} 💕`;
  popupMsg.textContent = `Aku janji gak bakal bikin kamu kesel lagi 🥺✨`;
  generateHearts();
  setTimeout(() => {
    popup.classList.remove('active');
    noScale = 1;
    yesScale = 1;
    noBtn.style.transform = `scale(1)`;
    yesBtn.style.transform = `scale(1)`;
  }, 5000);
});

// Fungsi buat animasi hati
function generateHearts() {
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = `${Math.random() * 100 - 50}px`;
    heart.style.top = `${Math.random() * 40 - 20}px`;
    heart.style.animationDelay = `${Math.random() * 0.3}s`;
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }
}
