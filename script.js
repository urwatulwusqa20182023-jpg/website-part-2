
// Simple Slider

let slides = document.querySelectorAll(".slide");

let index = 0;
















function showNextSlide() {

    slides[index].classList.remove("active");

    index = (index + 1) % slides.length;

    slides[index].classList.add("active");

}

if (slides.length > 0) setInterval(showNextSlide, 3000);

// Responsive menu toggle

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("show");

    });

}