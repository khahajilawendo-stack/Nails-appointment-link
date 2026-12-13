const APPOINTMENTS_KEY = "nailAppointments";
const appointmentsList = document.querySelector("#appointments-list");
const adminStatus = document.querySelector("#admin-status");
const pendingCount = document.querySelector("#pending-count");
const totalCount = document.querySelector("#total-count");
const enableNotifications = document.querySelector("#enable-notifications");

function getAppointments() {
    try {
        return JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || "[]");
    } catch {
        return [];
    }
}

function formatDate(date) {
    if (!date) return "";
    return new Intl.DateTimeFormat("en-KE", {
        year: "numeric",
        month: "short",
        day: "numeric"
    }).format(new Date(`${date}T00:00:00`));
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value ?? "";
    return element.innerHTML;
}

function renderAppointments() {
    const appointments = getAppointments();
    pendingCount.textContent = appointments.filter(item => item.status === "Pending").length;
    totalCount.textContent = appointments.length;
    appointmentsList.replaceChildren();

    if (!appointments.length) {
        appointmentsList.innerHTML = "<p class=\"empty-state\">No appointments have been booked yet.</p>";
        return;
    }

    appointments.forEach((appointment) => {
        const card = document.createElement("article");
        card.className = "appointment-card";
        card.innerHTML = `
            <div>
                <h3>${escapeHtml(appointment.name)}</h3>
                <p><strong>Service:</strong> ${escapeHtml(appointment.service)}</p>
                <p><strong>Date:</strong> ${formatDate(appointment.date)}</p>
                <p><strong>Time:</strong> ${escapeHtml(appointment.time)}</p>
                <p><strong>Location:</strong> ${escapeHtml(appointment.location)}</p>
            </div>
            <label class="appointment-status">
                Status
                <select data-id="${appointment.id}">
                    <option ${appointment.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option ${appointment.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                    <option ${appointment.status === "Completed" ? "selected" : ""}>Completed</option>
                    <option ${appointment.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                </select>
            </label>
        `;
        appointmentsList.appendChild(card);
    });

    appointmentsList.querySelectorAll("select").forEach((select) => {
        select.addEventListener("change", () => updateStatus(select.dataset.id, select.value));
    });
}

function updateStatus(id, status) {
    const appointments = getAppointments();
    const appointment = appointments.find(item => item.id === id);
    if (!appointment) return;

    appointment.status = status;
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
    adminStatus.textContent = `${appointment.name}'s appointment is now ${status}.`;
    renderAppointments();
}

function showBrowserNotification(appointment) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;

    new Notification("New nail appointment", {
        body: `${appointment.name} requested ${appointment.service} on ${formatDate(appointment.date)} at ${appointment.time}`,
        tag: appointment.id
    });
}

enableNotifications.addEventListener("click", async () => {
    if (!("Notification" in window)) {
        adminStatus.textContent = "This browser does not support notifications.";
        return;
    }

    const permission = await Notification.requestPermission();
    adminStatus.textContent = permission === "granted"
        ? "Notifications enabled."
        : "Notification permission was not granted.";
});

window.addEventListener("storage", (event) => {
    if (event.key !== APPOINTMENTS_KEY) return;

    let previousAppointments = [];
    try {
        previousAppointments = JSON.parse(event.oldValue || "[]");
    } catch {}

    const appointments = getAppointments();
    if (appointments.length > previousAppointments.length) {
        showBrowserNotification(appointments[0]);
        adminStatus.textContent = `New appointment from ${appointments[0].name}.`;
    }
    renderAppointments();
});

renderAppointments();