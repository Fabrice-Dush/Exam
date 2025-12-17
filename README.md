# Parking Management System

## Overview

This is a backend Parking Management System built with **Node.js, Express, and MySQL**.
It manages vehicle parking, automatic fee calculation, user roles, and revenue reporting.

---

## Features

### User Roles

#### Parking Manager

- Register and login
- Record vehicle entry time
- Record vehicle exit time
- Automatically calculate parking fees
- View active parked vehicles
- View parking history
- Generate **daily and monthly revenue reports**

#### Driver

- Register and login
- View own parking records
- View parking duration
- View total parking fees

---

## Parking Fee Rules

- First 1 hour: **1,500 RWF**
- Each additional hour: **1,000 RWF**
- Partial hours are rounded up to full hours

---

## Technologies Used

- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcrypt
- dotenv

---

## Database Schema

- users
- vehicles
- parkingRecord

---

## API Structure

```
/api/auth
/api/admin
/api/vehicles
/api/parking
```

---

## Environment Variables

```
PORT=8000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
```

---

## How to Run

1. Clone repository
2. Install dependencies

```
npm install
```

3. Configure database and `.env`
4. Run server

```
npm run dev
```

---

## Author

Parking Management System – Backend API
