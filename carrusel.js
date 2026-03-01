let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (dots[i]) dots[i].classList.remove("active");
  });

  slides[index].classList.add("active");
  if (dots[index]) dots[index].classList.add("active");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Auto cambio cada 5 segundos
setInterval(nextSlide, 5000);

// Controles manuales
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// Clic en los dots
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentSlide = i;
    showSlide(currentSlide);
  });
});

// Mostrar el primero al cargar
showSlide(currentSlide);
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (windows.scrollY > 10) {
      header.classList.add("scroll-activo");
    } else {
      header.classList.remove("scroll-activo");
    }
  });
  