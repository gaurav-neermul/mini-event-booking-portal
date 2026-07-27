CREATE TABLE events (
	id SERIAL PRIMARY KEY,
	title TEXT NOT NULL,
	location TEXT NOT NULL,
	event_date DATE NOT NULL,
	capacity INTEGER NOT NULL CHECK (capacity > 0) -- capacity > 0 means only values > 0
)



INSERT INTO events (title, location, event_date, capacity)
VALUES
('Full Stack Development Bootcamp', 'Computer Lab A', '2026-03-02', 20),
('AI Engineering Workshop', 'Computer Lab B', '2026-09-05', 35),
('.NET Development', 'Computer Lab C', '2026-10-10', 30);


CREATE TABLE attendees (
	id SERIAL PRIMARY KEY,
	full_name TEXT NOT NULL,
	email TEXT UNIQUE NOT NULL
)
INSERT INTO attendees (full_name, email)
VALUES
('John Smith', 'john-smith@example.com'),
('Sarah Johnson', 'sarahjohnson@hotmail.com'),
('Michael Brown', 'michael_brown@gmail.com');



CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
    attendee_id INTEGER REFERENCES attendees(id) ON DELETE CASCADE,
    UNIQUE(event_id, attendee_id)
);
INSERT INTO bookings (event_id, attendee_id)
VALUES
(1, 1),  -- John Smith -> Full Stack Development Bootcamp
(2, 2),  -- Sarah Johnson -> AI Engineering Workshop
(3, 3),  -- Michael Brown -> .NET Development Masterclass
(2, 1),  -- John Smith -> AI Engineering Workshop
(3, 2);  -- Sarah Johnson -> .NET Development Masterclass


