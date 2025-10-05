# MERN Book Review Platform

A full-stack **Book Review Platform** built with **MERN stack**. Users can **add books, view books, filter by genre/rating, and write reviews**. The frontend uses **React with Vite**, and the backend uses **Node.js, Express, and MongoDB**.

---

## Features

### Frontend
- Built with **React.js + Vite**.
- Responsive design with modern UI.
- **Book List Page**:
  - Search by title or author.
  - Filter by genre and rating.
  - Book cards with title, author, genre, and rating.
  - FAQ section with toggleable answers.
- **Add/Edit Book Page**:
  - Centered form with book image preview.
  - Add or edit book details: title, author, genre, price, description, image.
- **Book Details Page**:
  - View book info and reviews.
  - Button to write a review.
- Sticky footer with GitHub, LinkedIn, and Email links.

### Backend
- Built with **Node.js + Express + MongoDB**.
- **REST APIs** for:
  - `/books` – get all books.
  - `/books/:id` – get book details.
  - `/reviews/:bookId` – get reviews for a book.
- **CRUD operations** supported for books.
- JWT authentication (if implemented for add/edit/reviews).

---

## Tech Stack

| Frontend | Backend | Database |
|----------|--------|---------|
| React.js + Vite | Node.js + Express | MongoDB |
| React Router | JWT Authentication | Mongoose ODM |
| React Icons | Axios for API calls |          |
|  CSS / Inline CSS | dotenv for env vars | |

---

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/mern-book-review.git
cd mern-book-review
2. Install backend dependencies
bash
Copy code
cd backend
npm install
3. Install frontend dependencies
bash
Copy code
cd ../frontend
npm install
Running the Project
Backend
bash
Copy code
cd backend
npm run dev
Runs backend server on http://localhost:5000 (default, check .env)

Frontend
bash
Copy code
cd frontend
npm run dev
Runs frontend on http://localhost:5173

Folder Structure
pgsql
Copy code
mern-book-review/
├─ backend/
│  ├─ controllers/
│  ├─ models/
│  ├─ routes/
│  ├─ server.js
├─ frontend/
│  ├─ src/
│  │  ├─ pages/
│  │  ├─ components/
│  │  ├─ assets/
│  │  ├─ api.js
│  ├─ index.html
│  ├─ package.json
Usage
Open the frontend in your browser: http://localhost:5173

Browse all books.

Use the Add Book page to add new books.

Click a book to view details and add reviews.

Filter books by genre and rating.

Check the FAQ for guidance.

Screenshots

![alt text](image.png)

Author
Your Name – GitHub | LinkedIn

License
This project is licensed under the MIT License.

yaml
Copy code

---

I can also make an **enhanced version** including **FAQ toggle functionality, hover effects, and screenshots placeholders** with live preview instructions, so someone can directly use it for GitHub.  

Do you want me to make that enhanced version?