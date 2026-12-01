
/* ---------- MOBILE NAVIGATION ---------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* CLOSE MENU WHEN LINK IS CLICKED */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* ---------- TESTIMONIAL SLIDER ---------- */

const reviews = [
    {
        text: "A beautiful place to slow down. The coffee is amazing and the atmosphere feels incredibly peaceful.",
        name: "A Happy Guest"
    },
    {
        text: "The perfect little café for a weekend coffee date. Beautiful interiors and lovely handcrafted drinks.",
        name: "Coffee Lover"
    },
    {
        text: "My favourite place to work, relax and enjoy a really good cup of coffee. Everything feels so thoughtful.",
        name: "A Regular Visitor"
    }
];

let currentReview = 0;

const reviewText = document.getElementById("reviewText");
const reviewName = document.getElementById("reviewName");
const reviewCount = document.getElementById("reviewCount");


function showReview(index) {

    currentReview = (index + reviews.length) % reviews.length;

    reviewText.textContent = reviews[currentReview].text;

    reviewName.textContent = reviews[currentReview].name;

    reviewCount.textContent =
        `0${currentReview + 1} / 0${reviews.length}`;

}


document.getElementById("nextReview").addEventListener("click", () => {

    showReview(currentReview + 1);

});


document.getElementById("prevReview").addEventListener("click", () => {

    showReview(currentReview - 1);

});


/* ---------- SCROLL REVEAL ---------- */

const revealElements = document.querySelectorAll(
    ".intro-content, .about-content, .about-image, .menu-card, .section-heading, .testimonial-box, .contact-grid"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(element);

});
