import { useState } from 'react';

const BookList = ({ books, onDeleteBook, isLoading }) => {
  const [deletingIds, setDeletingIds] = useState(new Set());

  const handleDelete = async (id) => {
    console.log('BookList - Attempting to delete book with ID:', id);
    if (window.confirm('Are you sure you want to delete this book?')) {
      setDeletingIds(prev => new Set(prev).add(id));
      await onDeleteBook(id);
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  if (isLoading && books.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="text-gray-600 mt-4">Loading books...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 text-center">
        <div className="text-gray-400 text-6xl mb-4">📚</div>
        <h3 className="text-xl font-semibold text-gray-700">No Books Found</h3>
        <p className="text-gray-500 mt-2">Add a new book to get started!</p>
      </div>
    );
  }

  // Table View for larger screens
  return (
    <div className="space-y-4 md:space-y-0">
      {/* Desktop Table View */}
      <div className="hidden md:block bg-white rounded-lg shadow-lg overflow-hidden">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 p-6 border-b border-gray-200">
          Library Books ({books.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Author</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ISBN</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Year</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, index) => (
                <tr key={book._id} className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                }`}>
                  <td className="px-6 py-4 text-sm text-gray-800 font-medium">{book.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{book.author}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 font-mono">{book.isbn}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{book.publicationYear}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleDelete(book._id)}
                      disabled={deletingIds.has(book.id)}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md"
                    >
                      {deletingIds.has(book.id) ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Library Books ({books.length})</h2>
        {books.map(book => (
          <div
            key={book._id}
            className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500 hover:shadow-lg transition-shadow"
          >
            <div className="mb-3">
              <h3 className="text-lg font-bold text-gray-800 mb-1">{book.title}</h3>
              <p className="text-sm text-gray-600 mb-2">by <span className="font-semibold">{book.author}</span></p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-gray-500 text-xs font-semibold">ISBN</p>
                <p className="text-gray-800 font-mono font-semibold">{book.isbn}</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-gray-500 text-xs font-semibold">Year</p>
                <p className="text-gray-800 font-semibold">{book.publicationYear}</p>
              </div>
            </div>

            <button
              onClick={() => handleDelete(book._id)}
              disabled={deletingIds.has(book._id)}
              className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {deletingIds.has(book._id) ? 'Deleting...' : 'Delete Book'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
