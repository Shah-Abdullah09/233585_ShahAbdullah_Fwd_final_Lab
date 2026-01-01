# Smart Library System - Backend API

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Edit the `.env` file and replace `<db_password>` with your actual MongoDB password.

### 3. Start Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### GET /api/books
Retrieve all books from the database.

### POST /api/books
Add a new book. Required fields:
- title
- author
- isbn
- publicationYear

### DELETE /api/books/:id
Delete a book by its MongoDB ID.

## Server runs on: http://localhost:5000
