const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
const tableBody = document.getElementById('appointmentsTable');
const noDataDiv = document.getElementById('noData');

if (appointments.length === 0) {
    noDataDiv.style.display = 'block';
} else {
    // Sort by date (newest first)
    appointments.sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));

    appointments.forEach(appt => {
        const row = document.createElement('tr');
        const statusClass = `status-${appt.status.toLowerCase()}`;
        row.innerHTML = `
<td data-label="Patient">${appt.patientId}</td>
<td data-label="Doctor">${appt.doctor}</td>
<td data-label="Date & Time">${new Date(appt.dateTime).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' })}</td>
<td data-label="Status">
<span class="status ${statusClass}">${appt.status}</span>
</td>
<td data-label="Actions">
${appt.status === 'Pending' ? `
<a href="#" class="action-btn confirm-btn" onclick="updateStatus('${appt.id}', 'Confirmed')">Confirm</a>
<a href="#" class="action-btn cancel-btn" onclick="updateStatus('${appt.id}', 'Cancelled')">Cancel</a>
` : ''}
</td>
`;
        tableBody.appendChild(row);
    });
}

function updateStatus(id, newStatus) {
    let appts = JSON.parse(localStorage.getItem('appointments')) || [];
    const appt = appts.find(a => a.id === id);
    if (appt) {
        appt.status = newStatus;
        localStorage.setItem('appointments', JSON.stringify(appts));
        location.reload(); // Refresh to show updated UI
    }
}