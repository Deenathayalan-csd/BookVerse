import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function Cart({ cart, setCart, user }) {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function updateQuantity(id, value) {
    setCart(cart.map(book =>
      book._id === id
        ? {
            ...book,
            quantity: Math.max(1, book.quantity + value)
          }
        : book
    ));
  }

  function removeBook(id) {
    setCart(cart.filter(book => book._id !== id));
  }

  const total = cart.reduce(
    (sum, book) => sum + book.price * book.quantity,
    0
  );

  async function placeOrder(e) {
    e.preventDefault();

    if (!user) {
      alert('Please login first');
      navigate('/login');
      return;
    }

    try {
      setLoading(true);

      await api.post('/orders', {
        items: cart.map(book => ({
          bookId: book._id,
          quantity: book.quantity
        })),
        address,
        paymentMethod: 'Cash on Delivery'
      });

      alert('Order placed successfully!');

      setCart([]);
      navigate('/orders');

    } catch (err) {
      alert(
        err.response?.data?.message || 'Order failed'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">

      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (

        <div className="center">
          <h3>Your cart is empty</h3>

          <Link to="/books" className="btn">
            Continue Shopping
          </Link>
        </div>

      ) : (

        <>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Book</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {cart.map(book => (
                  <tr key={book._id}>

                    <td>{book.title}</td>
                    <td>₹{book.price}</td>

                    <td>

                      <div className="quantity">

                        <button
                          onClick={() =>
                            updateQuantity(book._id, -1)
                          }
                        >
                          -
                        </button>

                        <span>{book.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(book._id, 1)
                          }
                        >
                          +
                        </button>

                      </div>

                    </td>

                    <td>
                      ₹{book.price * book.quantity}
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => removeBook(book._id)}
                      >
                        Remove
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <div className="order-summary">

            <h3>Order Summary</h3>
            <hr />

            <h3>Total: ₹{total}</h3>

            <form onSubmit={placeOrder}>

              <label>Delivery Address</label>

              <textarea
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter your delivery address"
                required
              />

              <label>Payment Method</label>

              <input
                value="Cash on Delivery"
                readOnly
              />

              <button
                className="btn full-width"
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>

            </form>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;