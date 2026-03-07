const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // toggle menu slide
    hamburger.classList.toggle('toggle'); // animate hamburger
});

// Role selection logic
document.querySelectorAll('.role-option').forEach(option => {
    option.addEventListener('click', () => {
        document.querySelectorAll('.role-option').forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        document.getElementById('role').value = option.dataset.role;
    });
});

// Set default active
document.querySelector('[data-role="patient"]').classList.add('active');

// Form submit (placeholder - connect to Supabase/Firebase later)
document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Account creation in progress...\n\n(Will connect to Supabase/Firebase in next step)");
    // window.location.href = "dashboard.html";  // after successful signup
});