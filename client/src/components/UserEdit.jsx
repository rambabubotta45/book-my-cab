import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from './Anav';

function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get(`/users/${id}`);
      setForm({ name: res.data.name, email: res.data.email });
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${id}`, form);
      navigate('/users');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Anav />
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>Edit User</h2>
          <form onSubmit={handleSubmit}>
            <input className="input-field" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
            <input className="input-field" type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
            <button className="btn-block btn-yellow" type="submit">Update</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserEdit;
