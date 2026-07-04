# 🍽️ Restaurant Reservation System

A full-stack Restaurant Reservation System built using the MERN Stack that allows customers to reserve restaurant tables online and enables administrators to manage reservations efficiently.

## 🚀 Live Demo

**Frontend:**  
https://restaurant-reservation-system-one-beta.vercel.app

**Backend API:**  
https://restaurant-reservation-system-2eb1.onrender.com

---

## 📂 GitHub Repository

https://github.com/deekshithaanyaboina22-alt/restaurant-reservation-system

---

## ✨ Features

### Customer
- User Registration
- User Login with JWT Authentication
- Reserve Restaurant Tables
- View Personal Reservations
- Cancel Reservations
- Secure Logout

### Admin
- Admin Login
- View All Reservations
- Search Reservations by Date
- Update Reservation Time
- Manage Customer Reservations

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt

### Database
- MongoDB Atlas
- Mongoose

### Deployment
- Vercel
- Render

---

## 📸 Screenshots

### Login Page

![Login](screenshots/login-page.jpg)

---

### Register Page

![Register](screenshots/register-page.jpg)

---

### Customer Dashboard

![Customer Dashboard](screenshots/customer-dashboard.jpg)

---

### Reservation Created

![Reservation Created](screenshots/reservation-created.jpg)

---

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.jpg)

---

### Search Reservation

![Search Reservation](screenshots/search-reservation.jpg)

---

### No Reservations Found

![No Reservations](screenshots/no-reservation.jpg)

---

## 📁 Project Structure

```
restaurant-reservation-system
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   └── server.js
│
├── frontend
│   └── vite-project
│       ├── src
│       ├── public
│       └── package.json
│
└── screenshots
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/deekshithaanyaboina22-alt/restaurant-reservation-system.git
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend/vite-project
npm install
npm run dev
```

---

## 🔐 Environment Variables

### Backend (.env)

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📌 Future Improvements

- Email Notifications
- Online Payment Integration
- Reservation Availability Calendar
- Customer Profile Management
- Enhanced Mobile Responsiveness

---

## 👩‍💻 Author

**Deekshitha Anyaboina**

GitHub:
https://github.com/deekshithaanyaboina22-alt

LinkedIn:
https://www.linkedin.com/in/deekshitha-anyaboina

---

## 📄 License

This project is developed for learning purposes and internship assessment.