const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });
};

const PrescriptionsBtn = document.getElementById("PrescriptionsBtn");
const PrescriptionsLoader = document.getElementById("PrescriptionsLoader");

let currentPrescription = null;
document.getElementById('prescriptionForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // button hide
    PrescriptionsBtn.style.display = "none";

    // loader show
    PrescriptionsLoader.style.display = "block";
    setTimeout(()=>{
    const data = {
        patientId: document.getElementById('patientId').value.trim(),
        medicines: document.getElementById('medicines').value.trim(),
        notes: document.getElementById('notes').value.trim(),
        date: new Date().toISOString(),
        doctor: "Dr. Ahmed Khan" // You can make dynamic later
    };

    currentPrescription = data;

    // Save to patient's history
    let patients = JSON.parse(localStorage.getItem('patients')) || [];
    // Patient ko dhundo ya naya banao
    let patient = patients.find(p => p.id === data.patientId || p.name.toLowerCase() === data.patientId.toLowerCase());

    if (!patient) {
        // Agar patient nahi mila, to naya create karein
        patient = { id: data.patientId, name: data.patientId, medicalHistory: [] };
        patients.push(patient);
    }

    // History update karein
    patient.medicalHistory = patient.medicalHistory || [];
    patient.medicalHistory.push({
        date: data.date,
        type: 'prescription',
        details: `Medicines: ${data.medicines.replace(/\n/g, '; ')}\nNotes: ${data.notes || 'None'}`
    });

    localStorage.setItem('patients', JSON.stringify(patients));

    alert('Prescription saved successfully!');

    // button hide
    PrescriptionsBtn.style.display = "block";

    // loader show
    PrescriptionsLoader.style.display = "none";

    document.getElementById('downloadBtn').style.display = 'block';
    }, 1500)
});

// generatePDF Function
function generatePDF() {
  if (!currentPrescription) return alert('No prescription data found.');

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // --- 1. Header Design ---
  doc.setFillColor(30, 64, 175); // Dark Blue Color
  doc.rect(0, 0, 210, 40, 'F'); // Top bar
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("MediCare Hospital", 105, 20, { align: "center" });
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("123 Health Street, Karachi, Pakistan | Contact: +92 300 1234567", 105, 30, { align: "center" });

  // --- 2. Patient Info Section ---
  doc.setTextColor(40);
  doc.setFontSize(12);
  doc.text(`Patient Name/ID: ${currentPrescription.patientId}`, 15, 55);
  doc.text(`Date: ${new Date().toLocaleDateString('en-PK')}`, 150, 55);
  doc.text(`Doctor: ${currentPrescription.doctor}`, 15, 62);
  
  doc.setLineWidth(0.5);
  doc.line(15, 68, 195, 68); // Horizontal line

  // --- 3. Medicines Table (Using AutoTable) ---
  const medicineRows = currentPrescription.medicines.split('\n').map(m => [m]);
  
  doc.autoTable({
    startY: 75,
    head: [['Medicines & Prescribed Dosage']],
    body: medicineRows,
    theme: 'striped',
    headStyles: { fillColor: [16, 185, 129] }, // Green header
    styles: { fontSize: 11, cellPadding: 5 }
  });

  // --- 4. Notes Section ---
  let finalY = doc.lastAutoTable.finalY + 15;
  doc.setFont("helvetica", "bold");
  doc.text("Doctor's Instructions:", 15, finalY);
  
  doc.setFont("helvetica", "normal");
  const notesLines = doc.splitTextToSize(currentPrescription.notes || "No special instructions.", 180);
  doc.text(notesLines, 15, finalY + 8);

  // --- 5. Footer & Signature ---
  doc.setFontSize(10);
  doc.setTextColor(150);
  doc.text("__________________________", 150, 260);
  doc.text("Authorized Signature", 155, 265);
  
  doc.setFontSize(9);
  doc.text("Note: This is a digital prescription. Please bring it on your next visit.", 105, 285, { align: "center" });

  // Save PDF
  doc.save(`Prescription_${currentPrescription.patientId}.pdf`);
}