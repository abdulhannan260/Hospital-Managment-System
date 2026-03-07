const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

const patients = JSON.parse(localStorage.getItem('patients')) || [];
const tbody = document.getElementById('patientTable');

function renderPatients() {

    tbody.innerHTML = "";

    if (patients.length === 0) {
        tbody.innerHTML =
            '<tr><td colspan="4" style="text-align:center;">No patients added yet.</td></tr>';
    }

    patients.forEach((p, index) => {

        const tr = document.createElement('tr');

        tr.innerHTML = `

<td data-label="Name">${p.name}</td>
<td data-label="Age">${p.age}</td>
<td data-label="Contact">${p.contact}</td>

<td data-label="Actions">

<a href="patient-profile.html?id=${p.id}" class="action-btn view-btn">View Profile</a>
<a href="Book-appointment.html?patientId=${p.id}" class="action-btn book-btn">Book Appointment</a>
<button class="action-btn update-btn" onclick="updatePatient(${index})">Update</button>
<button class="action-btn delete-btn" onclick="deletePatient(${index})">Delete</button>

</td>

`;

        tbody.appendChild(tr);

    })

}

renderPatients();


function deletePatient(index) {

    let check = confirm("⚠️ Patient delete ho jayega. Kya aap confirm karte hain?");

    if (check) {

        patients.splice(index, 1);

        localStorage.setItem('patients', JSON.stringify(patients));

        renderPatients();

    }

}


function updatePatient(index) {

    const newName = prompt("Enter new name", patients[index].name)
    const newAge = prompt("Enter new age", patients[index].age)
    const newContact = prompt("Enter new contact", patients[index].contact)

    if (newName && newAge && newContact) {

        patients[index].name = newName
        patients[index].age = newAge
        patients[index].contact = newContact

        localStorage.setItem('patients', JSON.stringify(patients))

        renderPatients()

    }

}