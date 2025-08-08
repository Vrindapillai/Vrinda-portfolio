// Get the hamburger button and navbar
const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');

// Toggle the navbar visibility when the hamburger menu is clicked
hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Close the navbar when a link is clicked on mobile
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
// Add click-to-expand effect to internship cards
document.querySelectorAll('.internship-card').forEach(card => {
    card.addEventListener('click', function () {
        // Toggle an "expanded" class to enlarge the card
        card.classList.toggle('expanded');
    });
});
// Add click-to-expand effect to education cards
document.querySelectorAll('.education-card').forEach(card => {
    card.addEventListener('click', function () {
        // Toggle an "expanded" class to enlarge the card
        card.classList.toggle('expanded');
    });
});
