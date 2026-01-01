# Smart Library System
A full-stack web application for managing book collections efficiently. Built with React (Frontend) and Node.js + Express + MongoDB (Backend).

##  Project Description

The Smart Library System is a modern web application that allows users to manage their book collection with ease. Users can add new books with details like title, author, ISBN, and publication year, view all books in a responsive table/card layout, and delete books from the collection. The application features a beautiful, responsive UI with real-time feedback and seamless integration with MongoDB Atlas for data persistence.

### Features

 **Add Books**: Add new books with title, author, ISBN, and publication year
 **View Books**: Display all books in a responsive table (desktop) or card layout (mobile)
 **Delete Books**: Remove books from the collection with confirmation
 **Real-time Feedback**: Success and error messages for all operations
 **Form Validation**: Client-side validation for all input fields
 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
 **MongoDB Integration**: Persistent data storage with MongoDB Atlas

##  Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

##  Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)

##  Setup Instructions

### 1. Clone or Extract the Project

If you received this as a zip file, extract it to your desired location.

### 2. Backend Setup

```bash
# Navigate to the Backend directory
cd Backend

# Install dependencies
npm install

# Configure environment variables
# Open the .env file and update your MongoDB password
# Replace <db_password> with your actual MongoDB password
```

**Important**: Edit `Backend/.env` file:
```env
MONGODB_URI=mongodb+srv://233585_db_user:YOUR_PASSWORD_HERE@cluster11.vppsb1a.mongodb.net/smart_library?retryWrites=true&w=majority&appName=Cluster11
PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup

```bash
# Navigate to the Frontend directory
cd Frontend

# Install dependencies
npm install
```

##  Running the Application

You need to run both the backend and frontend servers simultaneously.

### Option 1: Using Two Terminal Windows

**Terminal 1 - Backend Server:**
```bash
cd Backend
npm start
```
You should see:
```
Server is running on http://localhost:5000
Ready to manage books!
MongoDB Connected Successfully!
Database: smart_library
```
**Terminal 2 - Frontend Server:**
```bash
cd Frontend
npm run dev
```
You should see:
```
VITE v5.4.21  ready in XXX ms
➜  Local:   http://localhost:3000/
```
### Option 2: Using PowerShell (Windows)
Open two separate PowerShell windows and run the commands from Option 1.
##  Access the Application

Once both servers are running:
1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You should see the Smart Library System interface
##  Using the Application

### Adding a Book
1. Fill in the form with book details:
   - **Title**: Enter the book title
   - **Author**: Enter the author name
   - **ISBN**: Enter the ISBN number
   - **Publication Year**: Enter the year (1000 - current year)
2. Click the "Add Book" button
3. The book will appear in the list below

### Viewing Books
- **Desktop**: Books are displayed in a table format
- **Mobile**: Books are displayed as cards
- The total count is shown in the header

### Deleting a Book
1. Click the "Delete" button on any book
2. Confirm the deletion in the popup dialog
3. The book will be removed from the database
##  Project Structure

```
233585_Fwd_final/
├── Backend/
│   ├── models/
│   │   └── Book.js              # Mongoose schema for books
│   ├── routes/
│   │   └── bookRoutes.js        # API routes (GET, POST, DELETE)
│   ├── .env                      # Environment variables (MongoDB URI)
│   ├── .gitignore               # Git ignore file
│   ├── package.json             # Backend dependencies
│   ├── server.js                # Express server entry point
│   └── README.md                # Backend documentation
│
├── Frontend/
│   ├── public/                  # Public assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookForm.jsx     # Add book form component
│   │   │   └── BookList.jsx     # Display books component
│   │   ├── App.jsx              # Main application component
│   │   ├── App.css              # Application styles
│   │   ├── index.css            # Global styles (Tailwind)
│   │   └── main.jsx             # React entry point
│   ├── index.html               # HTML template
│   ├── package.json             # Frontend dependencies
│   ├── vite.config.js           # Vite configuration
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   └── postcss.config.js        # PostCSS configuration
│
└── README.md                    # This file
```

## 🔌 API Endpoints

### GET /api/books
Retrieve all books from the database.

**Response:**
```json
{
  "success": true,
  "count": 2,
  "books": [
    {
      "_id": "60d5ec49f1b2c8b1f8e4e1a1",
      "title": "Book Title",
      "author": "Author Name",
      "isbn": "1234567890",
      "publicationYear": 2024
    }
  ]
}
```

### POST /api/books
Add a new book to the database.

**Request Body:**
```json
{
  "title": "Book Title",
  "author": "Author Name",
  "isbn": "1234567890",
  "publicationYear": 2024
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book added successfully",
  "book": { ... }
}
```

### DELETE /api/books/:id
Delete a book by its MongoDB ID.

**Response:**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "book": { ... }
}
```

##  Troubleshooting

### Backend won't start
- **Check MongoDB Connection**: Ensure your password in `.env` is correct
- **Port Already in Use**: Make sure port 5000 is not being used by another application
- **Dependencies**: Run `npm install` in the Backend directory

### Frontend won't start
- **Port Already in Use**: Make sure port 3000 is not being used
- **Dependencies**: Run `npm install` in the Frontend directory
- **Node Version**: Ensure you're using Node.js v16 or higher

### Can't connect to database
- **Password**: Special characters in MongoDB password need to be URL-encoded (e.g., `@` becomes `%40`)
- **Network**: Check your internet connection
- **MongoDB Atlas**: Verify your IP address is whitelisted in MongoDB Atlas

### Books not displaying
- **Backend Running**: Ensure the backend server is running on port 5000
- **CORS Issues**: Check browser console for CORS errors
- **Database Empty**: Add a book first to see if it appears

##  Environment Variables

### Backend (.env)
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```
##  Security Notes

- Never commit the `.env` file to version control
- Keep your MongoDB credentials secure
- Use environment variables for sensitive data
- Consider adding authentication for production
