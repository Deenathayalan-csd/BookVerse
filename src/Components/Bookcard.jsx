import { useNavigate } from 'react-router-dom';

function BookCard({ book, addToCart }) {
  const navigate = useNavigate();

  const handleBuyNow = () => {
  if (addToCart(book)) {
    navigate("/cart");
  }
};

  return (
    <div className="book-card">

      <img
        src={book.image}
        alt={book.title}
        onError={e => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/book-placeholder.svg';
        }}
      />

      <div className="book-info">

        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <small>{book.category}</small>

        <h3 className="price">₹{book.price}</h3>

        <button
  className="btn"
  onClick={() => {
    addToCart(book);
    alert(`${book.title} added to cart successfully!`);
  }}
>
  Add to Cart
</button>

        <button
          className="outline-btn"
          onClick={handleBuyNow}
        >
          Buy Now
        </button>

      </div>
    </div>
  );
}

export default BookCard;