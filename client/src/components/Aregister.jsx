import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Aregister() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/admin/register', form);
      navigate('/alogin');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div>
      <div className="navbar">
        <div className="brand">UCab App - Admin</div>
      </div>
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>Admin Register</h2>
          {error && <p className="error-text">{error}</p>}
          <form onSubmit={handleSubmit}>
            <input className="input-field" type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input className="input-field" type="email" name="email" placeholder="Email address" value={form.email} onChange={handleChange} required />
            <input className="input-field" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            <button className="btn-block btn-dark" type="submit">Signup</button>
          </form>
          <p className="auth-subtext">Already registered?</p>
          <Link to="/alogin">
            <button className="btn-block btn-yellow">Login</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Aregister;
