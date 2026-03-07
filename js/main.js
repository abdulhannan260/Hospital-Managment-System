const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // toggle menu slide
    hamburger.classList.toggle('toggle'); // animate hamburger
});