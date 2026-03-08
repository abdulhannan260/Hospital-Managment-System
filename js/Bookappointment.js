const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Auto-fill patientId from URL
const params = new URLSearchParams(window.location.search);
const patientIdFromURL = params.get("patientId");
if (patientIdFromURL) {
    document.getElementById("patientId").value = patientIdFromURL;
}

document.getElementById('apptForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const patientId = document.getElementById('patientId').value;
    const doctor = document.getElementById('doctor').value;
    const dateTime = document.getElementById('dateTime').value;
    const reason = document.getElementById('reason').value;

    const appointment = { patientId, doctor, dateTime, reason };

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    // Check if already booked
    if (appointments.some(a => a.patientId === patientId)) {
        alert("This patient already has an appointment booked!");
        return;
    }

    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));

    alert("Appointment booked successfully!");
    window.location.href = "Patient-list.html";
});