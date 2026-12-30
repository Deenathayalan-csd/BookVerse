import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await api.post('/auth/login', {
        email,
        password
      });

      localStorage.setItem(
        'user',
        JSON.stringify(res.data.user)
      );

      localStorage.setItem('token', res.data.token);

      setUser(res.data.user);

      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/books');
      }

    } catch (err) {
      setError(
        err.response?.data?.message || 'Login failed'
      );
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleLogin}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button className="btn full-width">
            Login
          </button>

        </form>

        <p>
          Don't have an account?{' '}
          <Link to="/signup">Signup</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;