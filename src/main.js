import './style.css'

const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function initDeck() {
  // Hide all slides except the first one
  updateSlides();
  scaleDeck();
  
  // Add keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'ArrowDown') {
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      prevSlide();
    }
  });

  // Handle window resize
  window.addEventListener('resize', scaleDeck);
}

function updateSlides() {
  slides.forEach((slide, index) => {
    if (window.matchMedia('print').matches) {
      slide.style.display = 'flex'; // Print all slides
      return;
    }
    
    if (index === currentSlide) {
      slide.style.display = 'flex';
    } else {
      slide.style.display = 'none';
    }
  });
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    updateSlides();
    scaleDeck();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlides();
    scaleDeck();
  }
}

function scaleDeck() {
  // If printing, remove transform
  if (window.matchMedia('print').matches) {
    slides.forEach(slide => slide.style.transform = 'none');
    return;
  }

  const activeSlide = slides[currentSlide];
  if (!activeSlide) return;

  // Calculate scale factor based on viewport size vs slide native size (1920x1080)
  // We want it to fit perfectly in the window
  const scaleX = window.innerWidth / 1920;
  const scaleY = window.innerHeight / 1080;
  
  // Use the smaller scale to ensure the whole slide fits without scrolling
  const scale = Math.min(scaleX, scaleY);
  
  activeSlide.style.transform = `scale(${scale})`;
}

// Ensure print mode shows everything correctly
window.matchMedia('print').addEventListener('change', (e) => {
  if (e.matches) {
    slides.forEach(slide => {
      slide.style.display = 'flex';
      slide.style.transform = 'none';
    });
  } else {
    updateSlides();
    scaleDeck();
  }
});

// Start the deck
initDeck();
