# Appointment Manager

A simple MERN stack (MongoDB, Express, React, Node.js) application to manage customer appointments.

## Tech Stack

- **Frontend:** React (Vite), Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## Project Structure

```
PracticeProject/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components (AppointmentForm, AppointmentList, StatusFilter)
│   │   ├── services/       # Axios API setup
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   └── package.json
└── server/                 # Node.js + Express backend
    ├── src/
    │   ├── config/         # Database connection
    │   ├── controllers/    # Route handlers
    │   ├── models/         # Mongoose schemas
    │   ├── routes/         # Express routes
    │   └── server.js       # Express entry point
    ├── .env.example
    └── package.json
```

## Setup & Run Instructions

### 1. Backend (`server`)

```bash
cd server
npm install
cp .env.example .env
# Update MONGO_URI in .env with your MongoDB connection string
npm run dev
```

### 2. Frontend (`client`)

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## API Endpoints (Planned)

- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create a new appointment
- `PATCH /api/appointments/:id/status` - Update an appointment's status

## Notes

- **Completed:** Project setup, folder structure, boilerplate files, and Appointment Mongoose model.
- **To Do:** Implement backend controllers, frontend UI components, validation, status filtering, and testing.
