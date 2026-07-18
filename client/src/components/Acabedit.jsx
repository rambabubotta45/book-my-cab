import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from './Anav';

function Acabedit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ drivername: '', carname: '', cartype: '', carno: '', price: '' });
  const [carImage, setCarImage] = useState(null);

  useEffect(() => {
    fetchCar();
  }, []);

  const fetchCar = async () => {
    try {
      const res = await api.get(`/cars/${id}`);
      setForm({
        drivername: res.data.drivername || '',
        carname: res.data.carname || '',
        cartype: res.data.cartype || '',
        carno: res.data.carno || '',
        price: res.data.price || '',
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (carImage) data.append('carImage', carImage);

      await api.put(`/cars/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/acabs');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Anav />
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>Edit Car Data</h2>
          <form onSubmit={handleSubmit}>
            <input className="input-field" type="text" name="drivername" value={form.drivername} onChange={handleChange} placeholder="Driver Name" />
            <input className="input-field" type="text" name="carname" value={form.carname} onChange={handleChange} placeholder="Car Model" />
            <input className="input-field" type="text" name="cartype" value={form.cartype} onChange={handleChange} placeholder="Car Type" />
            <input className="input-field" type="text" name="carno" value={form.carno} onChange={handleChange} placeholder="Car No" />
            <input className="input-field" type="text" name="price" value={form.price} onChange={handleChange} placeholder="Price" />
            <label className="field-label">Car Image</label>
            <input className="input-field" type="file" onChange={(e) => setCarImage(e.target.files[0])} />
            <button className="btn-block btn-yellow" type="submit">Update</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Acabedit;
