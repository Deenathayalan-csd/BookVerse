import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBookOpen, FaWallet, FaShoppingBag } from 'react-icons/fa';
import BookCard from '../Components/Bookcard';
import api from '../api';

function Home({ addToCart }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get('/books')
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Welcome to BookVerse</h1>
        <p>Discover your next favourite book.</p>

        <Link to="/books" className="btn">
          Explore Books
        </Link>
      </section>

      <section className="container">

        <h2>Featured Books</h2>

        <div className="book-grid">

          {books.slice(0, 4).map(book => (
            <BookCard
              key={book._id}
              book={book}
              addToCart={addToCart}
            />
          ))}

        </div>

        <div className="center">
          <Link to="/books" className="outline-btn">
            View All Books
          </Link>
        </div>

      </section>

      <section className="about-section">

        <h2>Why Choose BookVerse?</h2>

        <p className="about-subtitle">
          Making your reading journey simple and affordable.
        </p>

        <div className="features">

          <div className="feature-card">

            <div className="feature-icon">
              <FaBookOpen />
            </div>

            <h3>Wide Collection</h3>

            <p>
              Discover books across different categories
              and find your next favourite read.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaWallet />
            </div>

            <h3>Affordable Prices</h3>

            <p>
              Enjoy your favourite books at prices
              that fit your budget.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaShoppingBag />
            </div>

            <h3>Easy Shopping</h3>

            <p>
              Find and order your favourite books
              from the comfort of your home.
            </p>

          </div>

        </div>

      </section>
    </>
  );
}

export default Home;