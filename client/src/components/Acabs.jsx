import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from './Anav';

function Acabs() {
  const [cars, setCars] = useState([]);
  const [nameFilter, setNameFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await api.get('/cars');
      setCars(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this cab?')) return;
    try {
      await api.delete(`/cars/${id}`);
      fetchCars();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = cars
    .filter((c) => c.carname?.toLowerCase().includes(nameFilter.toLowerCase()))
    .filter((c) => c.cartype?.toLowerCase().includes(typeFilter.toLowerCase()))
    .sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price));

  return (
    <div>
      <Anav />
      <div className="page-wrap">
        <h1 className="page-title">Car List</h1>
        <div className="filters">
          <input placeholder="Search by car name" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} />
          <input placeholder="Search by car type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} />
          <button onClick={() => setSortAsc(!sortAsc)}>Sort Price {sortAsc ? '↑' : '↓'}</button>
        </div>

        <div className="cab-grid">
          {filtered.map((car) => (
            <div className="cab-card" key={car._id}>
              <img
                src={car.carImage ? `http://localhost:8000${car.carImage}` : 'https://via.placeholder.com/300x160?text=Car'}
                alt={car.carname}
              />
              <p><strong>Driver:</strong> {car.drivername}</p>
              <p><strong>Model:</strong> {car.carname}</p>
              <p><strong>Type:</strong> {car.cartype}</p>
              <p><strong>Number:</strong> {car.carno}</p>
              <p><strong>Price:</strong> ₹{car.price}/Km</p>
              <div className="cab-card-actions">
                <button className="card-btn edit" onClick={() => navigate(`/acabs/edit/${car._id}`)}>Edit</button>
                <button className="card-btn delete" onClick={() => handleDelete(car._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Acabs;
