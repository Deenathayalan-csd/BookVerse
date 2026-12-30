import { useState, useEffect } from 'react';
import api from '../api';

const emptyBook = {
  title: '',
  author: '',
  category: '',
  price: '',
  image: ''
};

function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyBook);
  const [editId, setEditId] = useState(null);

  async function loadData() {
    try {
      const bookRes = await api.get('/books');
      const orderRes = await api.get('/orders');

      setBooks(bookRes.data);
      setOrders(orderRes.data);

    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function saveBook(e) {
    e.preventDefault();

    try {
      if (editId) {
        await api.put(`/books/${editId}`, form);
        alert('Book updated successfully');
      } else {
        await api.post('/books', form);
        alert('Book added successfully');
      }

      setForm(emptyBook);
      setEditId(null);
      loadData();

    } catch (err) {
      alert(err.response?.data?.message || 'Operation failed');
    }
  }

  function editBook(book) {
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      price: book.price,
      image: book.image
    });

    setEditId(book._id);
    window.scrollTo(0, 0);
  }

  async function deleteBook(id) {
    if (!window.confirm('Delete this book?')) {
      return;
    }

    try {
      await api.delete(`/books/${id}`);
      loadData();
    } catch {
      alert('Unable to delete book');
    }
  }

  async function updateStatus(id, status) {
    try {
      await api.put(`/orders/${id}`, { status });
      loadData();
    } catch {
      alert('Unable to update status');
    }
  }

  return (
    <div className="container">

      <h2>Admin Dashboard</h2>

      <div className="dashboard-stats">

        <div className="stat-card">
          <h3>Total Books</h3>
          <h1>{books.length}</h1>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <h1>{orders.length}</h1>
        </div>

      </div>

      <div className="admin-form">

        <h3>{editId ? 'Edit Book' : 'Add New Book'}</h3>

        <form onSubmit={saveBook}>

          <div className="form-grid">

            <div>
              <label>Book Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Author</label>
              <input
                name="author"
                value={form.author}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Price</label>
              <input
                type="number"
                name="price"
                min="1"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <label>Image URL</label>

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Enter book image URL"
            required
          />

          <button className="btn">
            {editId ? 'Update Book' : 'Add Book'}
          </button>

          {editId && (
            <button
              type="button"
              className="outline-btn"
              onClick={() => {
                setEditId(null);
                setForm(emptyBook);
              }}
            >
              Cancel
            </button>
          )}

        </form>

      </div>

      <h2>Manage Books</h2>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {books.map(book => (
              <tr key={book._id}>

                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>₹{book.price}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editBook(book)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteBook(book._id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <h2>Manage Orders</h2>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>Customer</th>
              <th>Total</th>
              <th>Address</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {orders.map(order => (
              <tr key={order._id}>

                <td>{order.customerName}</td>
                <td>₹{order.total}</td>
                <td>{order.address}</td>

                <td>
                  <select
                    value={order.status}
                    onChange={e =>
                      updateStatus(order._id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminDashboard;