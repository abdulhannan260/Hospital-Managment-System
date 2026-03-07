const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // toggle menu slide
    hamburger.classList.toggle('toggle'); // animate hamburger
});

document.getElementById('patientForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const patient = {
        id: Date.now().toString(),
        name: document.getElementById('name').value.trim(),
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        contact: document.getElementById('contact').value.trim(),
        address: document.getElementById('address').value.trim(),
        medicalHistory: []
    };
    let patients = JSON.parse(localStorage.getItem('patients')) || [];
    patients.push(patient);
    localStorage.setItem('patients', JSON.stringify(patients));
    alert('Patient added successfully!');
    window.location.href = 'Patient-list.html';
});

// Logout Code html
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        // sirf logged in user delete karega
        localStorage.removeItem("loggedInUser");

        // agar sab data delete karna ho to
        // localStorage.clear();

        alert("Logout Successfully");

        window.location.href = "login.html";

    });

}