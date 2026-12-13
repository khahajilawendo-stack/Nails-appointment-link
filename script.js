const bookingForm = document.querySelector("#booking-form");
const bookingStatus = document.querySelector("#booking-status");
const OWNER_WHATSAPP = "254757572701";
const APPOINTMENTS_KEY = "nailAppointments";

function getAppointments() {
    try {
        return JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || "[]");
    } catch {
        return [];
    }
}

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const appointment = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name: formData.get("name").trim(),
        service: formData.get("service"),
        date: formData.get("date"),
        time: formData.get("time"),
        location: "Maseno, Nyawita",
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    const appointments = getAppointments();
    appointments.unshift(appointment);
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));

    const message = [
        "New appointment request",
        `Name: ${appointment.name}`,
        `Service: ${appointment.service}`,
        `Date: ${appointment.date}`,
        `Preferred time: ${appointment.time}`,
        `Location: ${appointment.location}`,
        `Status: ${appointment.status}`
    ].join("\n");
    const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    bookingStatus.hidden = false;
    bookingForm.reset();
});

const bookingDate = document.querySelector("#booking-date");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
bookingDate.min = today.toISOString().slice(0, 10);
