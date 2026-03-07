const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // toggle menu slide
    hamburger.classList.toggle('toggle'); // animate hamburger
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Login in progress...\n\n(Will connect Supabase/Firebase auth next)");
    // After real auth → redirect based on role
    // window.location.href = "dashboard-patient.html";  // or doctor / receptionist
});