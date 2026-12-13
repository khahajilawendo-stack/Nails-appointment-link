const bookingForm = document.querySelector("#booking-form");
const bookingStatus = document.querySelector("#booking-status");

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const message = [
        "Appointment booking request",
        `Name: ${formData.get("name")}`,
        `Service: ${formData.get("service")}`,
        `Date: ${formData.get("date")}`,
        `Preferred time: ${formData.get("time")}`,
        "Location: Maseno, Nyawita",
    ].join("\n");
    const whatsappUrl = `https://wa.me/254757572701?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    bookingStatus.hidden = false;
});

const bookingDate = document.querySelector("#booking-date");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
bookingDate.min = today.toISOString().slice(0, 10);