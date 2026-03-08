const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');
if (!id) {
    document.getElementById('profileInfo').innerHTML = '<p style="color:red; text-align:center;">No patient ID found. Go back to patient list.</p>';
} else {
    const patients = JSON.parse(localStorage.getItem('patients')) || [];
    const patient = patients.find(p => p.id === id);

    if (patient) {
        document.getElementById('profileInfo').innerHTML = `
          <p><strong>Name:</strong> ${patient.name}</p>
          <p><strong>Age:</strong> ${patient.age}</p>
          <p><strong>Gender:</strong> ${patient.gender}</p>
          <p><strong>Contact:</strong> ${patient.contact}</p>
          <p><strong>Address:</strong> ${patient.address || 'Not provided'}</p>
        `;

        const timeline = document.getElementById('timeline');
        if (patient.medicalHistory.length === 0) {
            timeline.innerHTML = '<p style="text-align:center; color:#64748b;">No medical history recorded yet.</p>';
        } else {
            // Sort latest first
            patient.medicalHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
            patient.medicalHistory.forEach(entry => {
                const div = document.createElement('div');
                div.className = 'timeline-item';
                div.innerHTML = `
              <strong>${new Date(entry.date).toLocaleString('en-PK')}</strong> — ${entry.type.toUpperCase()}<br>
              <div style="margin-top:0.5rem;">${entry.details.replace(/\n/g, '<br>')}</div>
            `;
                timeline.appendChild(div);
            });
        }
    } else {
        document.getElementById('profileInfo').innerHTML = '<p style="color:red; text-align:center;">Patient not found.</p>';
    }
}