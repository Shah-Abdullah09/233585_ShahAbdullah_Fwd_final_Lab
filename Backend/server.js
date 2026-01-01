import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bookRoutes from './routes/bookRoutes.js';

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// 1. express.json() - Parse JSON request bodies
app.use(express.json());

// 2. CORS - Enable Cross-Origin Resource Sharing for frontend
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📦 Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.error('⚠️  Server will run but database operations will fail!');
    console.error('💡 Fix: Update <db_password> in .env file with your real password');
  }
};

// Connect to MongoDB
connectDB();

// Routes
app.use('/api', bookRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Smart Library System API is running!',
    status: 'active',
    endpoints: {
      getAllBooks: 'GET /api/books',
      addBook: 'POST /api/books',
      deleteBook: 'DELETE /api/books/:id'
    }
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'Route not found' 
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false,
    message: 'Something went wrong!',
    error: err.message 
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📚 Ready to manage books!`);
});
