let projects = [];
const carousel = document.getElementById("carousel");

let currentScroll = 0;
let targetSpeed = 0.15;

/* HOVER → desaceleración suave */

carousel.addEventListener("mouseenter", () => {
  targetSpeed = 0;
});

carousel.addEventListener("mouseleave", () => {
  targetSpeed = 0.15;
});

/* LOAD */

async function loadProjects() {
  const res = await fetch("data/projects.json");
  projects = await res.json();

  renderCards();
  startAutoScroll();
}

/* RENDER */

function renderCards() {
  const fullList = [...projects, ...projects];

  fullList.forEach((project) => {
    const card = document.createElement("div");
    card.classList.add("project-card");

card.innerHTML = `
  <img src="${project.image}">
  <div class="project-card__overlay"></div>
  <div class="project-card__body">
    <p class="project-card__year">${project.year}</p>
    <h3 class="project-card__title">${project.title}</h3>
  </div>
`;

    card.addEventListener("click", () => showProject(project));

    carousel.appendChild(card);
  });
}

/* AUTO SCROLL (SUAVE REAL) */

function startAutoScroll() {
  let velocity = 0.15;

  function animate() {
    // easing hacia targetSpeed
    velocity += (targetSpeed - velocity) * 0.02;

    currentScroll += velocity;
    carousel.scrollLeft = currentScroll;

    // loop infinito sin salto
    if (currentScroll >= carousel.scrollWidth / 2) {
      currentScroll -= carousel.scrollWidth / 2;
    }

    if (currentScroll < 0) {
      currentScroll += carousel.scrollWidth / 2;
    }

    updateActiveCard();

    requestAnimationFrame(animate);
  }

  animate();
}

/* FLECHAS CON EASING (MUCHO MÁS PRO) */

function scrollTo(target) {
  const start = currentScroll;
  const change = target - start;
  const duration = 600;
  let startTime = null;

  function animateScroll(timestamp) {
    if (!startTime) startTime = timestamp;

    const progress = timestamp - startTime;
    const t = Math.min(progress / duration, 1);

    // easeOutCubic
    const ease = 1 - Math.pow(1 - t, 3);

    currentScroll = start + change * ease;
    carousel.scrollLeft = currentScroll;

    if (t < 1) {
      requestAnimationFrame(animateScroll);
    }
  }

  requestAnimationFrame(animateScroll);
}

document.querySelector(".arrow.left").onclick = () => {
  scrollTo(currentScroll - 400);
};

document.querySelector(".arrow.right").onclick = () => {
  scrollTo(currentScroll + 400);
};

/* CARD ACTIVA DINÁMICA */

function updateActiveCard() {
  const carouselRect = carousel.getBoundingClientRect();
  const center = carouselRect.left + carouselRect.width / 2;

  document.querySelectorAll(".card").forEach((card) => {
    const box = card.getBoundingClientRect();
    const cardCenter = box.left + box.width / 2;

    const distance = Math.abs(center - cardCenter);

    const scale = Math.max(0.85, 1 - distance / 1000);
    const opacity = Math.max(0.4, 1 - distance / 1200);

    card.style.transform = `scale(${scale})`;
    card.style.opacity = opacity;
  });
}

/* DETALLE PROYECTO */

function showProject(project) {
  document.getElementById("detailTitle").textContent = project.title;
  document.getElementById("detailYear").textContent = project.year;
  document.getElementById("detailDescription").textContent =
    project.description;

  document.getElementById("projectDetail").classList.add("active");
}

/* INIT */

loadProjects();