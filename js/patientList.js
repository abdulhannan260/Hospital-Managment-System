const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Get patients from localStorage
const patients = JSON.parse(localStorage.getItem('patients')) || [];
const tbody = document.getElementById('patientTable');

// Get all booked appointments from localStorage
const appointments = JSON.parse(localStorage.getItem('appointments')) || [];

// Function to check if a patient has booked an appointment
function isBooked(patientId) {
    return appointments.some(appt => appt.patientId === patientId);
}

function renderPatients() {
    tbody.innerHTML = "";

    if (patients.length === 0) {
        tbody.innerHTML =
            '<tr><td colspan="4" style="text-align:center;">No patients added yet.</td></tr>';
        return;
    }

    patients.forEach((p, index) => {

        const tr = document.createElement('tr');

        // Book button or tick
        const bookBtnHTML = isBooked(p.id)
            ? `<span class="action-btn booked-btn">✔ Appointment Booked</span>`
            : `<a href="Book-appointment.html?patientId=${p.id}" class="action-btn book-btn" id="book-${p.id}">Book Appointment</a>`;

        tr.innerHTML = `
<td data-label="Name">${p.name}</td>
<td data-label="Age">${p.age}</td>
<td data-label="Contact">${p.contact}</td>
<td data-label="Actions">
    <a href="patient-profile.html?id=${p.id}" class="action-btn view-btn">View Profile</a>
    ${bookBtnHTML}
    <button class="action-btn update-btn" onclick="updatePatient(${index})">Update</button>
    <button class="action-btn delete-btn" onclick="deletePatient(${index})">Delete</button>
</td>
        `;

        tbody.appendChild(tr);
    });
}

renderPatients();

// Delete patient
function deletePatient(index) {
    const check = confirm("⚠️ Are you sure you want to delete this patient?");
    if (check) {
        patients.splice(index, 1);
        localStorage.setItem('patients', JSON.stringify(patients));
        renderPatients();
    }
}

// Update patient
function updatePatient(index) {
    const newName = prompt("Enter new name", patients[index].name);
    const newAge = prompt("Enter new age", patients[index].age);
    const newContact = prompt("Enter new contact", patients[index].contact);
    const newAddress = prompt("Enter new address", patients[index].Address);

    if (newName && newAge && newContact) {
        patients[index].name = newName;
        patients[index].age = newAge;
        patients[index].contact = newContact;
        patients[index].address = newAddress;

        localStorage.setItem('patients', JSON.stringify(patients));
        renderPatients();
    }
}