const slides = document.querySelector(".slides");
const slideCount = document.querySelectorAll(".slide").length;
let index = 0;

function showSlide(n) {
  slides.style.transform = `translateX(-${n * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % slideCount;
  showSlide(index);
}

// Auto slide every 3 seconds
setInterval(nextSlide, 3000);

// Show the first slide
showSlide(index);


const toggle = document.getElementById("menu-toggle");
  const navbar = document.querySelector(".navbar");

  toggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });

  const track = document.querySelector('.carousel-track');
    const cards = Array.from(track.children);
    const prevButton = document.querySelector('.arrow.left');
    const nextButton = document.querySelector('.arrow.right');

    let currentIndex = 0;

    function updateCarousel() {
      const cardWidth = cards[0].getBoundingClientRect().width + 20; // card + margin
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    nextButton.addEventListener('click', () => {
      if (currentIndex < cards.length - 1) {
        currentIndex++;
        updateCarousel();
      }
    });

    prevButton.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });


    const logoTrack = document.querySelector('.logo-slider-track');
    const logoSlides = Array.from(logoTrack.children);
    const logoPrevBtn = document.querySelector('.logo-prev-btn');
    const logoNextBtn = document.querySelector('.logo-next-btn');
    const logoDotsContainer = document.querySelector('.logo-slider-dots');

    let logoIndex = 0;
    const logosPerPage = 4;
    const totalLogoPages = Math.ceil(logoSlides.length / logosPerPage);

    // Create dots
    for (let i = 0; i < totalLogoPages; i++) {
      const dot = document.createElement('span');
      dot.classList.add('logo-dot');
      if (i === 0) dot.classList.add('active');
      dot.dataset.index = i;
      logoDotsContainer.appendChild(dot);
    }
    const logoDots = document.querySelectorAll('.logo-dot');

    function updateLogoSlider() {
      const moveX = -(logoIndex * 100);
      logoTrack.style.transform = `translateX(${moveX}%)`;

      logoDots.forEach(dot => dot.classList.remove('active'));
      logoDots[logoIndex].classList.add('active');
    }

    logoNextBtn.addEventListener('click', () => {
      logoIndex = (logoIndex + 1) % totalLogoPages;
      updateLogoSlider();
    });

    logoPrevBtn.addEventListener('click', () => {
      logoIndex = (logoIndex - 1 + totalLogoPages) % totalLogoPages;
      updateLogoSlider();
    });

    logoDots.forEach(dot => {
      dot.addEventListener('click', () => {
        logoIndex = parseInt(dot.dataset.index);
        updateLogoSlider();
      });
    });
    