const eventForm = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");
const search = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

const titleInput = document.getElementById("title");
const locationInput = document.getElementById("location");
const dateInput = document.getElementById("event_date");
const capacityInput = document.getElementById("capacity");

let editId = null;

async function loadEvents(keyword = "") {
    try {
        const events = await fetchData(`/api/events?search=${encodeURIComponent(keyword)}`);

        eventList.innerHTML = "";

        if (events.length === 0) {
            eventList.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-warning">
                        No events found.
                    </div>
                </div>
            `;
            return;
        }

        events.forEach(event => {
            eventList.innerHTML += `
<div class="col-lg-4 col-md-6">

    <div class="card event-card h-100 fade-in">

        <div class="card-body">

            <div class="d-flex justify-content-between align-items-start mb-3">

                <div>

                    <h4 class="fw-bold mb-1">
                        ${event.title}
                    </h4>

                    <small class="text-muted">
                        Event #${event.id}
                    </small>

                </div>

                <span class="badge bg-primary fs-6">
                    ${event.booked_count}/${event.capacity}
                </span>

            </div>

            <hr>

            <p>
                <i class="bi bi-geo-alt-fill text-danger"></i>
                ${event.location}
            </p>

            <p>
                <i class="bi bi-calendar-event text-success"></i>
                ${formatDate(event.event_date)}
            </p>

            <p>

                <i class="bi bi-people-fill text-primary"></i>

                Capacity

                <div class="progress mt-2">

                    <div
                        class="progress-bar bg-success"
                        style="width:${(event.booked_count/event.capacity)*100}%">

                        ${event.booked_count}/${event.capacity}

                    </div>

                </div>

            </p>

            <div class="d-grid gap-2 mt-4">

                <button
                    class="btn btn-warning"
                    onclick="editEvent(${event.id})">

                    <i class="bi bi-pencil-square"></i>

                    Edit Event

                </button>

                <button
                    class="btn btn-danger"
                    onclick="deleteEvent(${event.id})">

                    <i class="bi bi-trash-fill"></i>

                    Delete Event

                </button>

            </div>

        </div>

    </div>

</div>
`;  
        });

    } catch (error) {}
}

eventForm.addEventListener("submit", async e => {

    e.preventDefault();

    const event = {
        title: titleInput.value.trim(),
        location: locationInput.value.trim(),
        event_date: dateInput.value,
        capacity: Number(capacityInput.value)
    };

    if (
        !event.title ||
        !event.location ||
        !event.event_date ||
        event.capacity < 1
    ) {
        return showNotification(
            "Please complete all fields correctly.",
            "warning"
        );
    }

    try {

        let data;

        if (editId) {

            data = await fetchData(`/api/events/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(event)
            });

            showNotification(data.message);

            editId = null;

        } else {

            data = await fetchData("/api/events", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(event)
            });

            showNotification(data.message);

        }

        eventForm.reset();

        loadEvents();

    } catch (error) {}

});

async function editEvent(id) {

    try {

        const event = await fetchData(`/api/events/${id}`);

        titleInput.value = event.title;
        locationInput.value = event.location;
        dateInput.value = event.event_date.split("T")[0];
        capacityInput.value = event.capacity;

        editId = id;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        showNotification(
            "Editing event.",
            "info"
        );

    } catch (error) {}

}

async function deleteEvent(id) {

    showConfirm(
        "Are you sure you want to delete this event?",
        async () => {

            try {

                const data = await fetchData(`/api/events/${id}`, {
                    method: "DELETE"
                });

                showNotification(data.message);

                loadEvents();

            } catch (error) {}

        }
    );

}

searchBtn.addEventListener("click", () => {

    loadEvents(search.value.trim());

});

search.addEventListener("keyup", () => {

    loadEvents(search.value.trim());

});

loadEvents();