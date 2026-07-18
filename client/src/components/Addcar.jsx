import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from './Anav';

function Addcar() {
  const [form, setForm] = useState({ drivername: '', carname: '', cartype: '', carno: '', price: '' });
  const [carImage, setCarImage] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (carImage) data.append('carImage', carImage);

      await api.post('/cars', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/acabs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add car');
    }
  };

  return (
    <div>
      <Anav />
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>Add Car</h2>
          {error && <p className="error-text">{error}</p>}
          <form onSubmit={handleSubmit}>
            <input className="input-field" type="text" name="drivername" value={form.drivername} onChange={handleChange} placeholder="Driver Name" required />
            <input className="input-field" type="text" name="carname" value={form.carname} onChange={handleChange} placeholder="Car Model" required />
            <input className="input-field" type="text" name="cartype" value={form.cartype} onChange={handleChange} placeholder="Car Type" required />
            <input className="input-field" type="text" name="carno" value={form.carno} onChange={handleChange} placeholder="Car No" required />
            <input className="input-field" type="text" name="price" value={form.price} onChange={handleChange} placeholder="Price" required />
            <label className="field-label">Car Image</label>
            <input className="input-field" type="file" onChange={(e) => setCarImage(e.target.files[0])} />
            <button className="btn-block btn-accent" style={{ background: '#FF9900' }} type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Addcar;
