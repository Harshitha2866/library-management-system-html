# Library Management System

A full-stack Library Management System that allows students to browse, borrow, and return books while administrators manage the library collection.

The application uses JWT-based authentication and role-based access control to provide separate functionality for administrators and students.

**Live Application:** https://library-management-system-html.netlify.app/

**GitHub Repository:** https://github.com/Harshitha2866/library-management-system-html

## Features

### Student
- Secure student login
- View available books
- Search books by title or author
- View total and available copies
- Borrow available books
- Return borrowed books
- View personal borrowing records

### Admin
- Secure admin login
- View and manage books
- Add new books
- Edit existing books
- Archive books
- Manage total and available copies
- Prevent archiving books with active rentals
- View student rental records

### Authentication & Security
- JWT-based authentication
- Role-based access control
- Protected REST API endpoints
- Separate permissions for Admin and Student
- Automatic login session expiration
- Environment variables excluded from Git

## Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- TiDB Cloud (MySQL compatible)
- MySQL2

**Authentication**
- JSON Web Tokens (JWT)
- Role-based authorization

**Deployment**
- Netlify – Frontend
- Render – Backend
- TiDB Cloud – Database

## Project Structure

```text
library-management-system-html/
│
├── client/
│   ├── index.html
│   ├── admin.html
│   ├── user.html
│   ├── books.html
│   ├── borrow-books.html
│   ├── my-rentals.html
│   ├── rentals.html
│   ├── add-book.html
│   ├── edit-book.html
│   │
│   ├── css/
│   └── js/
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── bookController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── bookRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Running Locally

1. Clone the repository:

```bash
git clone https://github.com/Harshitha2866/library-management-system-html.git
```

2. Navigate to the backend:

```bash
cd library-management-system-html/server
```

3. Install dependencies:

```bash
npm install
```

4. Configure the `.env` file with your database credentials and JWT secret.

5. Start the backend:

```bash
npm start
```

6. Open `client/index.html` using a local development server.

## Deployment

The application is deployed using Netlify for the frontend, Render for the backend, and TiDB Cloud for database hosting.

**Live Demo:** https://library-management-system-html.netlify.app/

## Author

Harshitha Minnikanti