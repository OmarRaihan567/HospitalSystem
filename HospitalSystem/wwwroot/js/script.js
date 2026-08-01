// Doctor data
const doctors = [
    {
        id: 1,
        name: "Dr. Ahmed Hassan",
        specialization: "Cardiology",
        image: "https://images.unsplash.com/photo-1612349317150-e539c59dc506?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Dr. Fatima Khan",
        specialization: "Dermatology",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Dr. Mohamed Youssef",
        specialization: "Neurology",
        image: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Dr. Aisha Ali",
        specialization: "Orthopedics",
        image: "https://images.unsplash.com/photo-1559839734033-6461efaf3cbb?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Dr. Hassan Ibrahim",
        specialization: "Pediatrics",
        image: "https://images.unsplash.com/photo-1631217314830-f9e6359b8903?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Dr. Noor Abdullah",
        specialization: "General Practice",
        image: "https://images.unsplash.com/photo-1637281426921-fd5badf60e7b?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Dr. Sara Omar",
        specialization: "Cardiology",
        image: "https://images.unsplash.com/photo-1608228355202-4a45b931e838?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Dr. Karim Saleh",
        specialization: "Neurology",
        image: "https://images.unsplash.com/photo-1630645927989-18cf421e99d5?w=400&h=300&fit=crop"
    }
];

// Appointments storage
let appointments = [];

// Pagination settings
const itemsPerPage = 3;
let currentPage = 1;
let filteredDoctors = [...doctors];

// Selected doctor for booking
let selectedDoctor = null;

// Time slots
const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
];

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    loadAppointments();
    setupDateRestriction();
});

// Page Navigation Functions - Updated for MVC
function goHome() {
    window.location.href = '/Home/Index';
}

function goToDoctors() {
    window.location.href = '/Home/Doctors';
}

function goToAppointments() {
    window.location.href = '/Home/ViewAppointments';
}

// Doctor Display Functions
function displayDoctors() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedDoctors = filteredDoctors.slice(startIndex, endIndex);

    const doctorsList = document.getElementById('doctorsList');
    doctorsList.innerHTML = '';

    if (paginatedDoctors.length === 0) {
        doctorsList.innerHTML = '<div class="col-12"><div class="alert alert-info">No doctors found matching your criteria.</div></div>';
        document.getElementById('paginationControls').innerHTML = '';
        return;
    }

    paginatedDoctors.forEach(doctor => {
        const doctorCard = document.createElement('div');
        doctorCard.className = 'col-md-4';
        doctorCard.innerHTML = `
            <div class="doctor-card">
                <img src="${doctor.image}" alt="${doctor.name}" class="doctor-image" onerror="this.src='https://via.placeholder.com/400x300?text=Dr.+${doctor.name.split(' ')[1]}'">
                <div class="doctor-info">
                    <div class="doctor-name">${doctor.name}</div>
                    <div class="doctor-specialization">🏥 ${doctor.specialization}</div>
                    <button class="book-btn" onclick="selectDoctor(${doctor.id})">Book Appointment</button>
                </div>
            </div>
        `;
        doctorsList.appendChild(doctorCard);
    });

    displayPagination();
}

function displayPagination() {
    const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
    const paginationControls = document.getElementById('paginationControls');
    paginationControls.innerHTML = '';

    // Previous button
    const prevLi = document.createElement('li');
    prevLi.className = `page-item ${currentPage === 1 ? 'disabled' : ''}`;
    prevLi.innerHTML = `<a class="page-link" href="#" onclick="previousPage(event)">Previous</a>`;
    paginationControls.appendChild(prevLi);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${i === currentPage ? 'active' : ''}`;
        li.innerHTML = `<a class="page-link" href="#" onclick="goToPage(${i}, event)">${i}</a>`;
        paginationControls.appendChild(li);
    }

    // Next button
    const nextLi = document.createElement('li');
    nextLi.className = `page-item ${currentPage === totalPages ? 'disabled' : ''}`;
    nextLi.innerHTML = `<a class="page-link" href="#" onclick="nextPage(event)">Next</a>`;
    paginationControls.appendChild(nextLi);
}

function goToPage(page, event) {
    event.preventDefault();
    currentPage = page;
    displayDoctors();
}

function previousPage(event) {
    event.preventDefault();
    if (currentPage > 1) {
        currentPage--;
        displayDoctors();
    }
}

function nextPage(event) {
    event.preventDefault();
    const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayDoctors();
    }
}

// Filter Functions
function filterDoctors() {
    const nameFilter = document.getElementById('filterName').value.toLowerCase();
    const specializationFilter = document.getElementById('filterSpecialization').value;

    filteredDoctors = doctors.filter(doctor => {
        const matchesName = doctor.name.toLowerCase().includes(nameFilter);
        const matchesSpecialization = specializationFilter === '' || doctor.specialization === specializationFilter;
        return matchesName && matchesSpecialization;
    });

    currentPage = 1;
    displayDoctors();
}

// Booking Functions
function selectDoctor(doctorId) {
    selectedDoctor = doctors.find(doc => doc.id === doctorId);

    if (selectedDoctor) {
        // Store selected doctor in localStorage so it persists across page reloads
        localStorage.setItem('selectedDoctor', JSON.stringify(selectedDoctor));
        // Navigate to BookAppointment page
        window.location.href = '/Home/BookAppointments';
    }
}

// Load selected doctor from localStorage when BookAppointment page loads
function loadSelectedDoctor() {
    const stored = localStorage.getItem('selectedDoctor');
    if (stored) {
        selectedDoctor = JSON.parse(stored);

        const nameElement = document.getElementById('selectedDoctorName');
        const specElement = document.getElementById('selectedDoctorSpec');

        if (nameElement) nameElement.textContent = selectedDoctor.name;
        if (specElement) specElement.textContent = selectedDoctor.specialization;

        // Update date input to not allow past dates
        const dateInput = document.getElementById('appointmentDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }

        // Populate time slots
        populateTimeSlots();
    }
}

function populateTimeSlots() {
    const timeSelect = document.getElementById('appointmentTime');
    timeSelect.innerHTML = '<option value="">Select Time</option>';

    timeSlots.forEach(time => {
        const option = document.createElement('option');
        option.value = time;
        option.textContent = time;
        timeSelect.appendChild(option);
    });
}

function setupDateRestriction() {
    const dateInput = document.getElementById('appointmentDate');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    // Add change event to restrict to Sun-Thu
    dateInput.addEventListener('change', function () {
        const date = new Date(this.value);
        const dayOfWeek = date.getDay();

        // Sunday = 0, Thursday = 4
        if (dayOfWeek === 5 || dayOfWeek === 6) { // Friday = 5, Saturday = 6
            alert('Appointments are only available Sunday through Thursday');
            this.value = '';
        }
    });
}

// Form submission - Updated for MVC
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('appointmentForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            submitAppointment();
        });
    }
});

function submitAppointment() {
    const patientName = document.getElementById('patientName').value;
    const appointmentDate = document.getElementById('appointmentDate').value;
    const appointmentTime = document.getElementById('appointmentTime').value;

    // Validation
    if (!patientName || !appointmentDate || !appointmentTime) {
        alert('Please fill all fields');
        return;
    }

    // Check if doctor is selected
    if (!selectedDoctor) {
        alert('Please select a doctor first');
        return;
    }

    // Check for double booking
    const isDuplicateBooking = appointments.some(apt =>
        apt.doctorId === selectedDoctor.id &&
        apt.date === appointmentDate &&
        apt.time === appointmentTime
    );

    if (isDuplicateBooking) {
        alert(`Dr. ${selectedDoctor.name} is already booked for ${appointmentTime} on ${appointmentDate}`);
        return;
    }

    // Create appointment
    const appointment = {
        id: Date.now(),
        patientName: patientName,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        specialization: selectedDoctor.specialization,
        date: appointmentDate,
        time: appointmentTime
    };

    appointments.push(appointment);
    saveAppointments();

    alert('Appointment booked successfully!');
    // Redirect to ViewAppointments page in MVC
    window.location.href = '/Home/ViewAppointments';
}

// Appointments Display Function
function displayAppointments() {
    const appointmentsList = document.getElementById('appointmentsList');
    appointmentsList.innerHTML = '';

    if (appointments.length === 0) {
        appointmentsList.innerHTML = `
            <div class="empty-state">
                <h4>📭 No Appointments Booked</h4>
                <p>You haven't booked any appointments yet.</p>
                <button class="btn btn-primary mt-3" onclick="goToDoctors()">Book an Appointment</button>
            </div>
        `;
        return;
    }

    appointments.forEach(appointment => {
        const formattedDate = new Date(appointment.date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const appointmentCard = document.createElement('div');
        appointmentCard.className = 'appointment-card';
        appointmentCard.innerHTML = `
            <h5>📋 Appointment Details</h5>
            <div class="appointment-detail">
                <span class="detail-label">Patient Name</span>
                <span class="detail-value">${appointment.patientName}</span>
            </div>
            <div class="appointment-detail">
                <span class="detail-label">Doctor Name</span>
                <span class="detail-value">Dr. ${appointment.doctorName}</span>
            </div>
            <div class="appointment-detail">
                <span class="detail-label">Specialization</span>
                <span class="detail-value">${appointment.specialization}</span>
            </div>
            <div class="appointment-detail">
                <span class="detail-label">Date</span>
                <span class="detail-value">${formattedDate}</span>
            </div>
            <div class="appointment-detail">
                <span class="detail-label">Time</span>
                <span class="detail-value">${appointment.time}</span>
            </div>
            <button class="btn btn-sm btn-danger mt-3" onclick="deleteAppointment(${appointment.id})">Cancel Appointment</button>
        `;
        appointmentsList.appendChild(appointmentCard);
    });
}

// Delete appointment function
function deleteAppointment(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        appointments = appointments.filter(apt => apt.id !== id);
        saveAppointments();
        displayAppointments();
    }
}

// Local Storage Functions
function saveAppointments() {
    localStorage.setItem('hospitalAppointments', JSON.stringify(appointments));
}

function loadAppointments() {
    const saved = localStorage.getItem('hospitalAppointments');
    if (saved) {
        appointments = JSON.parse(saved);
    }
}

// Initialize on page load
window.addEventListener('load', function () {
    loadAppointments();
    setupDateRestriction();
    loadSelectedDoctor();
});