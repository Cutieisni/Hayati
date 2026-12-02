// ====== EDIT THIS PART ======
// Put your 10 pictures in the SAME folder as index.html, and name them photo1.jpg ... photo10.jpg
// (or change the file names below to match your real photo names). Write your own message for each one.
// Messages are inside backticks ` ` so you can use apostrophes like you're or don't.
const memories = [
  { img: 'photo1.jpg',  text: `Happy birthday, Dentistry! ` },
  { img: 'photo2.jpg',  text: `When we were freshmen, we were grouped as Cutie performers for PANAGHIUSA 2024, performing a cultural dance to represent our Batch Kalingan. Those days are core memories. ` },
  { img: 'photo3.jpg',  text: `We may have different circles of friends now, but it doesn't matter.` },
  { img: 'photo4.jpg',  text: `After all, I value you all individually same with Lyn ko, Malia ko, Amalyyy, Hanii, Pressyy, Hanifa, Syl, Rayyyy and Hidaya, not as a group or circle..` },
  { img: 'photo5.jpg',  text: `I will consider myself your confidant or a friend, Dentistry (your nickname from me).` },
  { img: 'photo6.jpg',  text: `I've seen you crying, doubting, falling inlove, happy, giggling, moody, hindi namamansin and ranting about life.I acknowledge those moments of knowing you.` },
  { img: 'photo7.jpg',  text: `My fellow Team Sochall with Ma'am Pia and Sir Master Joph for ERTC 2026` },
  { img: 'photo8.jpg',  text: `All I pray for you is to stay healthy biopsychologically, and to do things that make you happy..` },
  { img: 'photo9.jpg',  text: `Be blessed with the right people, land in the right places, and receive the right amount of success with a contented heart and soul. Allahumma Ameen.` },
  { img: 'photo10.jpg', text: `Kayani, kanunay, para sa kaugmaon.  Your Hayati, your cloveryyy.` }
];
// ============================

const gift = document.getElementById('gift');
const intro = document.getElementById('intro');
const main = document.getElementById('main');
const carousel = document.getElementById('carousel');
const counter = document.getElementById('counter');

let current = 0;
let cards = [];

// the script is running, so hide the "something did not load" warning
document.getElementById('warn').remove();

// ---------- open the gift ----------
// this is near the top on purpose, so the gift always opens
let opened = false;

function openGift() {
  if (opened) return;
  opened = true;

  gift.classList.add('open');
  for (let i = 0; i < 25; i++) setTimeout(makeHeart, i * 40);   // little burst of hearts

  setTimeout(() => {
    intro.classList.add('hidden');
    main.classList.remove('hidden');
    update();
  }, 900);
}

// clicking anywhere on the gift screen opens it
intro.addEventListener('click', openGift);
gift.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') openGift();
});

// ---------- falling hearts ----------
function makeHeart() {
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = Math.random() > 0.5 ? '❤' : '♡';
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (10 + Math.random() * 22) + 'px';
  h.style.animationDuration = (5 + Math.random() * 6) + 's';
  document.getElementById('hearts').appendChild(h);

  // remove it after it has fallen so the page doesn't get heavy
  setTimeout(() => h.remove(), 11000);
}
setInterval(makeHeart, 350);

// ---------- build the cards ----------
function buildCards() {
  memories.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-inner">
        <div class="face front">
          <div class="photo" style="background-image:url('${m.img}')"></div>
          <div class="tap">Tap to read</div>
        </div>
        <div class="face back"><p>${m.text}</p></div>
      </div>`;

    // if the picture isn't there yet, show a blue placeholder instead
    const test = new Image();
    test.onerror = () => {
      const photo = card.querySelector('.photo');
      photo.style.backgroundImage = 'linear-gradient(135deg, #1b5fbf, #4da3ff)';
      photo.textContent = i + 1;
    };
    test.src = m.img;

    card.addEventListener('click', () => {
      if (i === current) {
        card.classList.toggle('flipped');   // center card: flip it
      } else {
        goTo(i);                            // side card: bring it to the center
      }
    });

    carousel.appendChild(card);
    cards.push(card);
  });
}

// ---------- positions ----------
function update() {
  cards.forEach((card, i) => {
    const d = i - current;
    const abs = Math.abs(d);
    const spread = window.innerWidth < 600 ? 70 : 110;

    card.style.transform =
      `translateX(${d * spread}px) translateZ(${-abs * 120}px) rotateY(${-d * 30}deg)`;
    card.style.zIndex = 10 - abs;
    card.style.opacity = abs > 3 ? 0 : 1 - abs * 0.15;
    card.style.pointerEvents = abs > 3 ? 'none' : 'auto';

    if (d !== 0) card.classList.remove('flipped');
  });
  counter.textContent = (current + 1) + ' / ' + memories.length;
}

function goTo(n) {
  current = (n + memories.length) % memories.length;   // loops around
  update();
}

document.getElementById('next').addEventListener('click', () => goTo(current + 1));
document.getElementById('prev').addEventListener('click', () => goTo(current - 1));

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft') goTo(current - 1);
});

// swipe on phones
let startX = 0;
carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
carousel.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) goTo(diff < 0 ? current + 1 : current - 1);
});

window.addEventListener('resize', update);

buildCards();
update();