import { useState, useEffect } from 'react';
import api from '../api';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/orders/my')
      .then(res => setOrders(res.data))
      .catch(() => setError('Unable to load orders'));
  }, []);

  return (
    <div className="container">

      <h2>My Orders</h2>

      {error && <p className="error">{error}</p>}

      {orders.length === 0 && !error ? (

        <p>No orders placed yet.</p>

      ) : (

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Books</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {orders.map(order => (
                <tr key={order._id}>

                  <td>{order._id.slice(-6)}</td>

                  <td>
                    {order.items.map((item, index) => (
                      <p key={index}>
                        {item.title} × {item.quantity}
                      </p>
                    ))}
                  </td>

                  <td>₹{order.total}</td>

                  <td>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <span className={
                      order.status === 'Delivered'
                        ? 'status delivered'
                        : 'status'
                    }>
                      {order.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default MyOrders;