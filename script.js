
// Select carousel elements

const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const slideStatus = document.getElementById("slide-status");

// Start on the first slide

let currentSlide = 0;


// Display the selected slide

function showSlide(index) {

    slides.forEach(function(slide) {
        slide.hidden = true;
    });

    slides[index].hidden = false;

    const heading = slides[index]
        .querySelector("h2")
        .textContent
        .replace(/\s+/g, " ")
        .trim();

    slideStatus.textContent =
        `Slide ${index + 1} of ${slides.length}: ${heading}`;
}

// Next slide

nextBtn.addEventListener("click", function() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
});

// Previous slide

prevBtn.addEventListener("click", function() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
});
// Initialize the carousel

showSlide(currentSlide);