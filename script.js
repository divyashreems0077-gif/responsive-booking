
const form = document.getElementById("bookingForm");
const tableBody = document.getElementById("bookingTableBody");

const STORAGE_KEY = "responsiveBookingData";

let bookings = [];

try {
    bookings = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
    bookings = [];
}

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-GB");
}

function addBookingToTable(booking) {
    const row = document.createElement("tr");

    const values = [
        booking.id,
        booking.name,
        booking.destination,
        formatDate(booking.date),
        booking.persons,
        booking.status
    ];

    values.forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    tableBody.appendChild(row);
}

// Display saved bookings
bookings.forEach(addBookingToTable);

// Generate unique booking ID
function generateBookingId() {
    const highestId = bookings.reduce((max, booking) => {
        const number = parseInt(booking.id.replace("BK", ""), 10);
        return Math.max(max, number || 0);
    }, 3);

    return "BK" + String(highestId + 1).padStart(3, "0");
}

// Handle form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const date = document.getElementById("date").value;
    const persons = Number(document.getElementById("persons").value);

    if (!name || !destination || !date || !Number.isInteger(persons) || persons < 1) {
        alert("Please enter valid booking details.");
        return;
    }

    const booking = {
        id: generateBookingId(),
        name: name,
        destination: destination,
        date: date,
        persons: persons,
        status: "Confirmed"
    };

    bookings.push(booking);

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch (error) {
        bookings.pop();
        alert("Unable to save booking in this browser.");
        return;
    }

    addBookingToTable(booking);

    // Update booking summary
    document.getElementById("summaryName").textContent = name;
    document.getElementById("summaryDestination").textContent = destination;
    document.getElementById("summaryDate").textContent = formatDate(date);
    document.getElementById("summaryPersons").textContent = persons;
    document.getElementById("summaryStatus").textContent = "Confirmed";

    alert("Booking added successfully!");

    form.reset();
});
