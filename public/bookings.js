const attendeeForm = document.getElementById("attendeeForm");
const bookingForm = document.getElementById("bookingForm");
const attendeeSelect = document.getElementById("attendee");
const eventSelect = document.getElementById("event");
const bookingList = document.getElementById("bookingList");

const fullNameInput = document.getElementById("full_name");
const emailInput = document.getElementById("email");

async function loadAttendees() {
    try {

        const attendees = await fetchData("/api/attendees");

        attendeeSelect.innerHTML =
            `<option value="">Select Attendee</option>`;

        attendees.forEach(attendee => {

            attendeeSelect.innerHTML += `
                <option value="${attendee.id}">
                    ${attendee.full_name}
                </option>
            `;

        });

    } catch (error) {}
}

async function loadEvents() {
    try {

        const events = await fetchData("/api/events");

        eventSelect.innerHTML =
            `<option value="">Select Event</option>`;

        events.forEach(event => {

            if (Number(event.booked_count) < Number(event.capacity)) {

                eventSelect.innerHTML += `
                    <option value="${event.id}">
                        ${event.title} (${event.booked_count}/${event.capacity})
                    </option>
                `;

            }

        });

    } catch (error) {}
}

async function loadBookings() {

    try {

        const bookings = await fetchData("/api/bookings");

        bookingList.innerHTML = "";

        if (bookings.length === 0) {

            bookingList.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        No bookings found.
                    </td>
                </tr>
            `;

            return;
        }

        bookings.forEach(booking => {

            bookingList.innerHTML += `
                <tr class="fade-in">
                    <td>${booking.full_name}</td>
                    <td>${booking.email}</td>
                    <td>${booking.title}</td>
                    <td>${formatDate(booking.event_date)}</td>
                    <td>${booking.location}</td>
                    <td>
                        <button
                            class="btn btn-danger btn-sm"
                            onclick="deleteBooking(${booking.id})">
                            Cancel
                        </button>
                    </td>
                </tr>
            `;

        });

    } catch (error) {}

}

attendeeForm.addEventListener("submit", async e => {

    e.preventDefault();

    const attendee = {
        full_name: fullNameInput.value.trim(),
        email: emailInput.value.trim()
    };

    if (!attendee.full_name || !attendee.email) {
        return showNotification(
            "Please complete all fields.",
            "warning"
        );
    }

    try {

        const data = await fetchData("/api/attendees", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(attendee)
        });

        showNotification(data.message);

        attendeeForm.reset();

        loadAttendees();

    } catch (error) {}

});

bookingForm.addEventListener("submit", async e => {

    e.preventDefault();

    if (!attendeeSelect.value || !eventSelect.value) {
        return showNotification(
            "Please select an attendee and an event.",
            "warning"
        );
    }

    try {

        const data = await fetchData("/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                attendee_id: attendeeSelect.value,
                event_id: eventSelect.value
            })
        });

        showNotification(data.message);

        bookingForm.reset();

        loadBookings();
        loadEvents();

    } catch (error) {}

});

async function deleteBooking(id) {

    showConfirm(
        "Are you sure you want to cancel this booking?",
        async () => {

            try {

                const data = await fetchData(`/api/bookings/${id}`, {
                    method: "DELETE"
                });

                showNotification(data.message);

                loadBookings();
                loadEvents();

            } catch (error) {}

        }
    );

}

loadAttendees();
loadEvents();
loadBookings();