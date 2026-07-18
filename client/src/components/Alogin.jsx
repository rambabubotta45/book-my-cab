import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Alogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/admin/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('admin', JSON.stringify(res.data.admin));
      navigate('/ahome');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div>
      <div className="navbar">
        <div className="brand">UCab App - Admin</div>
      </div>
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>Admin Login</h2>
          {error && <p className="error-text">{error}</p>}
          <form onSubmit={handleSubmit}>
            <input className="input-field" type="email" name="email" placeholder="Email address" value={form.email} onChange={handleChange} required />
            <input className="input-field" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            <button className="btn-block btn-dark" type="submit">Login</button>
          </form>
          <p className="auth-subtext">New admin?</p>
          <Link to="/aregister">
            <button className="btn-block btn-yellow">Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Alogin;
