# 🎟️ Mini Event Booking Portal

![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-success?style=for-the-badge&logo=render)
![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-Framework-000000?style=for-the-badge&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A full-stack event booking web application built with **Node.js**, **Express.js**, **MySQL**, **HTML**, **CSS**, and **Vanilla JavaScript**. The application enables users to browse available events, make bookings, and manage event information through a responsive web interface.

---
## 🚀 Live Demo

🌐 **The application is deployed and accessible online:**

**https://mini-event-booking-portal.onrender.com/**

You can explore the application without installing any software locally.

> **Note:** The application is hosted on Render's free tier. If the server has been inactive, the initial request may take **30–60 seconds** while the service starts.

---
---

# 📖 Overview
-
The **Mini Event Booking Portal** demonstrates how a modern web application integrates a frontend, backend, and relational database.

The project includes:

- Responsive landing page
- Event management
- Event booking
- Dashboard
- MySQL database
- REST API
- Dynamic frontend using Fetch API

It was developed as a practical exercise to strengthen full-stack development skills and understand how frontend applications communicate with backend services and databases.

---

# ✨ Features

### 🎉 Event Management

- View available events
- Display event details
- Store events in MySQL

### 🎫 Booking System

- Book an event
- Store booking information
- View existing bookings

### 📊 Dashboard

- Display system information
- View event statistics
- Quick navigation

### 💻 Backend

- Express.js server
- REST API
- MySQL integration
- JSON responses

### 📱 Frontend

- Responsive design
- Dynamic updates
- Client-side validation

---

# 🛠 Technologies Used

## Backend

- Node.js
- Express.js
- MySQL
- MySQL2

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

---

# 📂 Project Structure

```
mini_event_booking_portal/
│
├── public/
│   ├── index.html
│   ├── dashboard.html
│   ├── events.html
│   ├── bookings.html
│   ├── script.js
│   ├── dashboard.js
│   ├── events.js
│   ├── bookings.js
│   └── style.css
│
├── Pictures/
│   ├── Landing.png
│   ├── Dashboard.png
│   ├── Events Display.png
│   ├── Events Booking.png
│   └── Bookings.png
│
├── server.js
├── db.js
├── schema.sql
├── mini_event_booking_portal.sql
├── package.json
├── .env
└── README.md
```

---

# 🚀 Installation

## Clone the repository

```bash
git clone https://github.com/Gaurav-WB/mini-event-booking-portal.git
```

Navigate into the project.

```bash
cd mini-event-booking-portal
```

Install dependencies.

```bash
npm install
```

---

# ⚙ Database Setup

1. Open MySQL Workbench or phpMyAdmin.
2. Create a new database.
3. Import:

```
schema.sql
```

or

```
mini_event_booking_portal.sql
```

4. Update your `.env` file with your database credentials.

Example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mini_event_booking_portal
```

---

# ▶ Running the Project

Start the server.

```bash
npm start
```

or

```bash
node server.js
```

Open your browser.

```
http://localhost:3000
```

---

# 📸 Application Screenshots

## Landing Page

![Landing](Pictures/Landing.png)

---

## Dashboard

![Dashboard](Pictures/Dashboard.png)

---

## Events

![Events](Pictures/Events%20Display.png)

---

## Book Event

![Booking](Pictures/Events%20Booking.png)

---

## Bookings

![Bookings](Pictures/Bookings.png)

---

# 🎯 Learning Outcomes

This project demonstrates:

- REST APIs
- CRUD Operations
- Express.js Routing
- MySQL Integration
- SQL Queries
- Database Relationships
- Client-Server Architecture
- Fetch API
- DOM Manipulation
- Form Validation
- JSON Data Exchange

---

# 🔮 Future Improvements

- User authentication
- Admin panel
- Event categories
- Search and filtering
- Event images
- Booking cancellation
- Email confirmation
- QR Code tickets
- Payment integration
- Pagination
- Dark mode
- Docker support
- Deployment on Render

---


# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Gaurav Neermul**

- GitHub: https://github.com/gaurav-wb
- LinkedIn: https://www.linkedin.com/in/gaurav-neermul-ng/

---

# ⭐ Support

If you found this project useful, please consider giving it a **⭐ Star** on GitHub.