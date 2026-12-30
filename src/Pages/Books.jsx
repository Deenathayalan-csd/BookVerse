import { useState, useEffect } from 'react';
import BookCard from '../Components/Bookcard';
import api from '../api';

function Books({ addToCart }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/books')
      .then(res => setBooks(res.data))
      .catch(() => setError('Unable to load books'));
  }, []);

  const categories = [
    'All',
    ...new Set(books.map(book => book.category))
  ];

  const filteredBooks = books.filter(book => {

    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === 'All' || book.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="container">

      <h2>Explore Books</h2>

      <div className="filter-section">

        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item}>{item}</option>
          ))}
        </select>

      </div>

      {error && <p className="error">{error}</p>}

      <div className="book-grid">

        {filteredBooks.map(book => (
          <BookCard
            key={book._id}
            book={book}
            addToCart={addToCart}
          />
        ))}

      </div>

      {filteredBooks.length === 0 && !error && (
        <p className="center">No books found.</p>
      )}

    </div>
  );
}

export default Books;