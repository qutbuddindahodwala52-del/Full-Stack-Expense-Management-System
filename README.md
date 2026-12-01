# Full Stack Expense Management System

A full-stack expense management application built using the MERN stack. It helps users manage their expenses through an interactive dashboard and analytics.

## Features

- User Registration and Login
- Secure Authentication using JWT
- Password Hashing using bcryptjs
- Expense Management
- Transaction History
- Interactive Dashboard
- Expense Analytics and Charts
- About Page
- Privacy Policy

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
Full-Stack-Expense-Management-System/
│
├── Backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── expensetrackings/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/qutbuddindahodwala52-del/Full-Stack-Expense-Management-System.git
```

### 2. Backend Setup

```bash
cd Full-Stack-Expense-Management-System/Backend
npm install
```

Create a `.env` file inside the `Backend` folder and configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Full-Stack-Expense-Management-System/expensetrackings
npm install
npm start
```

The React application will start on:

```text
http://localhost:3000
```

## Environment Variables

Never upload your actual `.env` file or secret credentials to GitHub.

## Author

**Qutbuddin**

---

*Full Stack Expense Management System – Built with the MERN Stack.*
