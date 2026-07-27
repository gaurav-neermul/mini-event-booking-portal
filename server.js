const express = require("express") //import express framework
const pool = require("./db") //Import the PostgreSQL connection pool from our db.js file
const app = express() // Create a new Express application

const PORT = process.env.PORT || 3000; //Use the PORT from the env - if there isn't one, use 3000
//a middleware is an airport security, everyone passes through before coming to the gate 
app.use(express.json()); // if the incoming reqest contains json, convert it into a js obj 
app.use(express.static("public")); //make everything inside the public folder available to the browser 


app.get("/api/events", async (req, res) => {
    try {
        const { search } = req.query;
        let query = `
            SELECT
                events.id,
                events.title,
                events.location,
                events.event_date,
                events.capacity,
                COUNT(bookings.id) AS booked_count
            FROM events
            LEFT JOIN bookings
                ON events.id = bookings.event_id
        `;
        const values = [];
        if (search) {
            query += `
                WHERE events.title ILIKE $1
                OR events.location ILIKE $1
            `;
            values.push(`%${search}%`);
        }
        query += `
            GROUP BY
                events.id,
                events.title,
                events.location,
                events.event_date,
                events.capacity
            ORDER BY events.event_date ASC;
        `;
        const result = await pool.query(query, values);
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch events."
        });
    }
});

app.get("/api/events/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM events WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Event not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch event."
        });
    }
});
app.post("/api/events", async (req, res) => {
    try {
        const { title, location, event_date, capacity } = req.body;

        if (!title || !location || !event_date || !capacity) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (capacity < 1) {
            return res.status(400).json({
                message: "Capacity must be greater than 0."
            });
        }

        const result = await pool.query(
            `INSERT INTO events
            (title, location, event_date, capacity)
            VALUES ($1,$2,$3,$4)
            RETURNING *`,
            [title, location, event_date, capacity]
        );

        res.status(201).json({
            message: "Event added successfully.",
            event: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to add event."
        });
    }
});
app.put("/api/events/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, location, event_date, capacity } = req.body;

        if (!title || !location || !event_date || !capacity) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (capacity < 1) {
            return res.status(400).json({
                message: "Capacity must be greater than 0."
            });
        }

        const result = await pool.query(
            `UPDATE events
             SET title=$1,
                 location=$2,
                 event_date=$3,
                 capacity=$4
             WHERE id=$5
             RETURNING *`,
            [title, location, event_date, capacity, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Event not found."
            });
        }

        res.json({
            message: "Event updated successfully.",
            event: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to update event."
        });
    }
});


app.delete("/api/events/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM events
             WHERE id=$1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Event not found."
            });
        }

        res.json({
            message: "Event deleted successfully."
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to delete event."
        });
    }
});


app.post("/api/attendees", async (req, res) => {
    try {
        const { full_name, email } = req.body;

        if (!full_name || !email) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const existing = await pool.query(
            "SELECT * FROM attendees WHERE email=$1",
            [email]
        );

        if (existing.rows.length > 0) {
            return res.status(400).json({
                message: "Email already exists."
            });
        }

        const result = await pool.query(
            `INSERT INTO attendees(full_name,email)
             VALUES($1,$2)
             RETURNING *`,
            [full_name, email]
        );

        res.status(201).json({
            message: "Attendee added successfully.",
            attendee: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to add attendee."
        });
    }
});
app.post("/api/bookings", async (req, res) => {
    try {
        const { event_id, attendee_id } = req.body;

        if (!event_id || !attendee_id) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const bookingExists = await pool.query(
            `SELECT *
             FROM bookings
             WHERE event_id=$1
             AND attendee_id=$2`,
            [event_id, attendee_id]
        );

        if (bookingExists.rows.length > 0) {
            return res.status(400).json({
                message: "Booking already exists."
            });
        }
        const capacityResult = await pool.query(
            `SELECT
                events.capacity,
                COUNT(bookings.id) AS booked
             FROM events
             LEFT JOIN bookings
                ON events.id=bookings.event_id
             WHERE events.id=$1
             GROUP BY events.capacity`,
            [event_id]
        );

        if (capacityResult.rows.length === 0) {
            return res.status(404).json({
                message: "Event not found."
            });
        }

        const capacity = Number(capacityResult.rows[0].capacity);
        const booked = Number(capacityResult.rows[0].booked);

        if (booked >= capacity) {
            return res.status(400).json({
                message: "Event is full."
            });
        }

        const result = await pool.query(
            `INSERT INTO bookings(event_id,attendee_id)
             VALUES($1,$2)
             RETURNING *`,
            [event_id, attendee_id]
        );

        res.status(201).json({
            message: "Booking created successfully.",
            booking: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to create booking."
        });
    }
});

app.get("/api/bookings", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                bookings.id,
                attendees.full_name,
                attendees.email,
                events.title,
                events.location,
                events.event_date
            FROM bookings
            JOIN attendees
                ON bookings.attendee_id = attendees.id
            JOIN events
                ON bookings.event_id = events.id
            ORDER BY events.event_date ASC
        `);

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch bookings."
        });
    }
});

app.delete("/api/bookings/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM bookings
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Booking not found."
            });
        }

        res.json({
            message: "Booking cancelled successfully."
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to cancel booking."
        });
    }
});

app.get("/api/stats", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                (SELECT COUNT(*) FROM events) AS total_events,
                (SELECT COUNT(*) FROM attendees) AS total_attendees,
                (SELECT COUNT(*) FROM bookings) AS total_bookings,
                (SELECT COALESCE(SUM(capacity),0) FROM events) AS total_capacity
        `);

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to load dashboard statistics."
        });
    }
});

app.get("/api/attendees", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM attendees ORDER BY full_name"
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch attendees."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`); //starts listening to the server on the specified port 

});