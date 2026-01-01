import { useState, useEffect } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import './App.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const App = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch all books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/books`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }
      
      const data = await response.json();
      console.log('Fetched books:', data);
      const booksArray = Array.isArray(data) ? data : data.books || [];
      console.log('Books array:', booksArray);
      setBooks(booksArray);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to load books. Please refresh the page.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddBook = async (formData) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(`${API_BASE_URL}/books`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to add book');
      }

      const newBook = await response.json();
      
      setBooks(prevBooks => [
        ...prevBooks,
        newBook.book || newBook,
      ]);

      setSuccessMessage('✓ Book added successfully!');
    } catch (err) {
      console.error('Error adding book:', err);
      setError('Failed to add book. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    try {
      setError(null);
      console.log('Deleting book with ID:', bookId);

      const response = await fetch(`${API_BASE_URL}/books/${bookId}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      console.log('Delete response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete book');
      }

      setBooks(prevBooks => prevBooks.filter(book => book._id !== bookId));
      setSuccessMessage('✓ Book deleted successfully!');
    } catch (err) {
      console.error('Error deleting book:', err);
      setError(err.message || 'Failed to delete book. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center">
            <span className="text-4xl mr-3">📚</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Smart Library</h1>
              <p className="text-gray-600 text-sm md:text-base">Manage your book collection efficiently</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Alert Messages */}
        {successMessage && (
          <div className="mb-6 p-4 md:p-5 bg-green-100 border-l-4 border-green-500 text-green-700 rounded-lg shadow-md animate-fadeIn">
            <p className="font-semibold text-sm md:text-base">{successMessage}</p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 md:p-5 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-lg shadow-md animate-fadeIn">
            <p className="font-semibold text-sm md:text-base">{error}</p>
          </div>
        )}

        {/* Form Section */}
        <section className="mb-12">
          <BookForm onAddBook={handleAddBook} isLoading={isLoading} />
        </section>

        {/* Book List Section */}
        <section>
          <BookList 
            books={books} 
            onDeleteBook={handleDeleteBook} 
            isLoading={isLoading && books.length === 0}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-sm">&copy; 2026 Smart Library System. Built with React.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
