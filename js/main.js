// Archivo principal JS para SaCaseta
// Puedes agregar aquí la lógica JS que necesites

const slides = document.querySelectorAll('.slide');
const texts = document.querySelectorAll('.hero-text .text');
const logo = document.querySelector('.logo-final');

let index = 0;
let timeoutId = null;

function getTextDuration(text) {
  // 0.2 segundos por palabra, mínimo 1s, máximo 4s
  const words = text.trim().split(/\s+/).length;
  return Math.max(1000, Math.min(words * 600, 4000));
}

function showSlide(idx) {
  slides.forEach(s => s.classList.remove('active'));
  texts.forEach(t => t.classList.remove('active'));
  if (idx < slides.length) {
    slides[idx].classList.add('active');
    texts[idx].classList.add('active');
  }
}

function nextSlide() {
  // Oculta el texto y slide actuales
  slides[index].classList.remove('active');
  texts[index].classList.remove('active');

  index++;

  if (index < slides.length) {
    // Pequeño descanso antes de mostrar el siguiente (300ms)
    setTimeout(() => {
      slides[index].classList.add('active');
      texts[index].classList.add('active');
      // Calcula duración según palabras
      const duration = getTextDuration(texts[index].textContent);
      timeoutId = setTimeout(nextSlide, duration);
    }, 300);
  } else {
    // Último: muestra el logo después de un descanso
    setTimeout(() => {
      logo.classList.add('active');
    }, 400);
  }
}

// Inicia la animación
window.addEventListener('DOMContentLoaded', () => {
  // Oculta el logo al inicio
  logo.classList.remove('active');
  // Muestra el primer slide/texto
  showSlide(0);
  // Calcula duración del primer texto
  const duration = getTextDuration(texts[0].textContent);
  timeoutId = setTimeout(nextSlide, duration);
});

let currentIndex = 0;
let slidesData = [];

const track = document.querySelector('.split-track');
const btnNext = document.querySelector('.arrow.right');
const btnPrev = document.querySelector('.arrow.left');

fetch('data/split.json')
  .then(res => res.json())
  .then(data => {
    slidesData = data;
    renderSlides();
  });

function renderSlides() {
  track.innerHTML = '';

  slidesData.forEach(slide => {
    const slideEl = document.createElement('div');
    slideEl.classList.add('split-slide');

    if (slide.reverse) {
      slideEl.classList.add('reverse');
    }

    slideEl.innerHTML = `
      <div class="split-image" style="background-image:url('${slide.image}')"></div>
      <div class="split-text">
        <h2>${slide.title}</h2>
        <p>${slide.text}</p>
      </div>
    `;

    track.appendChild(slideEl);
  });
}

function updateCarousel() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  document.querySelectorAll('.split-slide').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.split-slide')[currentIndex].classList.add('active');
}

btnNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slidesData.length;
  updateCarousel();
});

btnPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slidesData.length) % slidesData.length;
  updateCarousel();
});

