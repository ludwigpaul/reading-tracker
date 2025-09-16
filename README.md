# Reading Tracker

A simple Node.js & Express application to track books, add notes, and manage your reading progress.

## Features

- Add new books with title, author, genre, and page count
- List all books
- Add notes and ratings to books
- RESTful API endpoints
- TypeScript support
- PostgreSQL database integration
- SQL database integration
- Unit and integration tests with Jest and Supertest
- Logging with a custom logger

## Installation

1. **Clone the repository:**
    git clone <your-repo-url> cd reading-tracker
2. **Install dependencies:**
    npm install
3. **Set up the database:**
    - Ensure you have **PostgreSQL** installed and running.
    - Configure your PostgreSQL connection in the environment or config file.
    - Run any provided migration scripts if available.
4. **Build the project:**
    npm run build

## Usage

1. **Start the server:**
    npm start
   The server will run on [http://localhost:3000](http://localhost:3000).

2. **API Endpoints:**
    - `GET /books` — List all books.
    - `POST /books` — Add a new book.  
      **Body:**
      ```json
      {
        "user_id": 1,
        "title": "Book Title",
        "author": "Author Name",
        "genre": "Genre",
        "page_count": 123
      }
      ```
    - `POST /books/:id/notes` — Add a note to a book.  
      **Body:**
      ```json
      {
        "content": "Note content",
        "rating": 5
      }
      ```

## Testing

Run all tests:
npm test

Tests are written with Jest and Supertest and cover all API endpoints and error cases.

## Project Structure
reading-tracker/
│
├── src/
│   ├── controllers/
│   │   └── bookController.ts
│   ├── services/
│   │   └── bookService.ts
│   ├── repositories/
│   │   └── bookRepository.ts
│   ├── models/
│   │   ├── book.ts
│   │   └── note.ts
│   ├── routes/
│   │   └── bookRoutes.ts
│   ├── utils/
│   │   └── logger.ts
│   └── app.ts
│
├── database/
│   └── schema.sql
│
├── package.json
├── tsconfig.json
├── .env
└── README.md

## Requirements
- Node.js v14 or higher
- PostgreSQL
- npm
- TypeScript
- Jest
- Supertest
- Express
- pg (PostgreSQL client for Node.js)
- winston (for logging)
- dotenv (for environment variable management)
