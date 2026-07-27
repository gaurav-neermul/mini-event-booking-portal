async function loadStats() {
    try {
        const data = await fetchData("/api/stats");

        document.getElementById("totalEvents").textContent = data.total_events;
        document.getElementById("totalAttendees").textContent = data.total_attendees;
        document.getElementById("totalBookings").textContent = data.total_bookings;
        document.getElementById("totalCapacity").textContent = data.total_capacity;

    } catch (error) {}
}

loadStats();
