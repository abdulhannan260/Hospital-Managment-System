// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });
}

// Get Appointments from LocalStorage
let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

const tableBody = document.getElementById('appointmentsTable');
const noDataDiv = document.getElementById('noData');

// Function to Render Appointments
function renderAppointments() {

    tableBody.innerHTML = '';

    if (appointments.length === 0) {
        if (noDataDiv) noDataDiv.style.display = 'block';
        return;
    } else {
        if (noDataDiv) noDataDiv.style.display = 'none';
    }

    // Sort by newest date
    appointments.sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));

    appointments.forEach(appt => {

        const row = document.createElement('tr');

        const status = appt.status ? appt.status : "Pending";
        const statusClass = "status-" + status.toLowerCase();

        row.innerHTML = `
<td data-label="Patient">${appt.patientId || "N/A"}</td>
<td data-label="Doctor">${appt.doctor || "N/A"}</td>
<td data-label="Date & Time">${appt.dateTime ? new Date(appt.dateTime).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' }) : "N/A"}</td>
<td data-label="Status"><span class="status ${statusClass}">${status}</span></td>
<td data-label="Actions">
    ${status === 'Pending' ? `
    <button class="action-btn confirm-btn" onclick="updateStatus('${appt.id}','Confirmed')">Confirm</button>
    <button class="action-btn cancel-btn" onclick="updateStatus('${appt.id}','Cancelled')">Cancel</button>
    ` : ''}
    <button class="action-btn update-btn" onclick="editAppointment('${appt.id}')">Update</button>
    <button class="action-btn delete-btn" onclick="deleteAppointment('${appt.id}')">Delete</button>
</td>
        `;

        tableBody.appendChild(row);
    });
}

// Update Appointment Status
function updateStatus(id, newStatus) {
    const index = appointments.findIndex(a => String(a.id) === String(id));
    if (index !== -1) {
        appointments[index].status = newStatus;
        localStorage.setItem('appointments', JSON.stringify(appointments));
        renderAppointments();
    }
}

// Delete Appointment
function deleteAppointment(id) {
    if (confirm("Are you sure you want to delete this appointment?")) {
        appointments = appointments.filter(a => String(a.id) !== String(id));
        localStorage.setItem('appointments', JSON.stringify(appointments));
        renderAppointments();
    }
}

// Edit/Update Appointment
function editAppointment(id) {
    const appt = appointments.find(a => String(a.id) === String(id));
    if (!appt) return alert("Appointment not found");

    const newPatient = prompt("Enter new Patient ID:", appt.patientId);
    const newDoctor = prompt("Enter new Doctor Name:", appt.doctor);
    const newDateTime = prompt("Enter new Date & Time (YYYY-MM-DD HH:MM):", appt.dateTime);

    if (newPatient && newDoctor && newDateTime) {
        appt.patientId = newPatient;
        appt.doctor = newDoctor;
        appt.dateTime = new Date(newDateTime).toISOString();
        localStorage.setItem('appointments', JSON.stringify(appointments));
        renderAppointments();
    }
}

// Initial Render
renderAppointments();