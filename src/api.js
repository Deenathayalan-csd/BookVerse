import axios from 'axios';
import bcrypt from 'bcryptjs';

const http = axios.create({
  baseURL: 'http://localhost:5000'
});

// Error handling

function showError(message) {
  throw {
    response: {
      data: { message }
    }
  };
}

// Get logged-in user

function currentUser() {
  return JSON.parse(localStorage.getItem('user') || 'null');
}

// Demo admin validation

function checkAdmin() {
  if (currentUser()?.role !== 'admin') {
    showError('Admin access required');
  }
}

// Maintain compatibility with MongoDB IDs

function convertId(data) {
  return {
    ...data,
    _id: String(data.id)
  };
}

function convertResponse(res) {
  return {
    ...res,
    data: Array.isArray(res.data)
      ? res.data.map(convertId)
      : convertId(res.data)
  };
}

const api = {

  // GET - Retrieve data

  async get(url) {

    if (url === '/orders/my') {
      const user = currentUser();

      if (!user) {
        showError('Please login first');
      }

      const res = await http.get('/orders', {
        params: {
          userId: user.id
        }
      });

      return convertResponse(res);
    }

    if (url === '/orders') {
      checkAdmin();
    }

    const res = await http.get(url);

    return convertResponse(res);
  },


  // POST - Create data

  async post(url, data) {

    // Signup

    if (url === '/auth/signup') {

      const email = data.email.trim().toLowerCase();

      const res = await http.get('/users', {
        params: { email }
      });

      if (res.data.length > 0) {
        showError('Email already registered');
      }

      const hashedPassword = await bcrypt.hash(
        data.password,
        10
      );

      return await http.post('/users', {
        id: crypto.randomUUID(),
        name: data.name.trim(),
        email,
        password: hashedPassword,
        role: 'user'
      });
    }


    // Login

    if (url === '/auth/login') {

      const email = data.email.trim().toLowerCase();

      const res = await http.get('/users', {
        params: { email }
      });

      const user = res.data[0];

      if (
        !user ||
        !(await bcrypt.compare(data.password, user.password))
      ) {
        showError('Invalid email or password');
      }

      return {
        data: {
          token: 'demo-session',
          user: {
            id: String(user.id),
            _id: String(user.id),
            name: user.name,
            email: user.email,
            role: user.role
          }
        }
      };
    }


    // Place Order

    if (url === '/orders') {

      const user = currentUser();

      if (!user) {
        showError('Please login first');
      }

      if (!data.items?.length || !data.address?.trim()) {
        showError('Cart and address are required');
      }

      let total = 0;
      const items = [];

      for (const item of data.items) {

        if (
          !Number.isInteger(item.quantity) ||
          item.quantity < 1
        ) {
          showError('Invalid quantity');
        }

        const res = await http.get(
          `/books/${item.bookId}`
        );

        const book = res.data;

        total += Number(book.price) * item.quantity;

        items.push({
          bookId: String(book.id),
          title: book.title,
          price: Number(book.price),
          quantity: item.quantity
        });
      }

      const res = await http.post('/orders', {
        id: crypto.randomUUID(),
        userId: user.id,
        customerName: user.name,
        items,
        total,
        address: data.address.trim(),
        paymentMethod: 'Cash on Delivery',
        status: 'Pending',
        createdAt: new Date().toISOString()
      });

      return convertResponse(res);
    }


    // Admin - Add Book

    if (url === '/books') {

      checkAdmin();

      const price = Number(data.price);

      if (!Number.isFinite(price) || price < 1) {
        showError('Enter a valid book price');
      }

      const res = await http.post('/books', {
        ...data,
        id: crypto.randomUUID(),
        price
      });

      return convertResponse(res);
    }

    return await http.post(url, data);
  },


  // PUT - Update Book or Order

  async put(url, data) {

    checkAdmin();

    if (url.startsWith('/books/')) {

      const price = Number(data.price);

      if (!Number.isFinite(price) || price < 1) {
        showError('Enter a valid book price');
      }

      data = {
        ...data,
        price
      };
    }

    const res = await http.patch(url, data);

    return convertResponse(res);
  },


  // DELETE - Remove Book

  async delete(url) {

    checkAdmin();

    return await http.delete(url);
  }

};

export default api;