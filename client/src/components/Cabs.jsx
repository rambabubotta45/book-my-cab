import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Unav from './Unav';

function Cabs() {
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

  const filtered = cars
    .filter((c) => c.carname?.toLowerCase().includes(nameFilter.toLowerCase()))
    .filter((c) => c.cartype?.toLowerCase().includes(typeFilter.toLowerCase()))
    .sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price));

  return (
    <div>
      <Unav />
      <div className="page-wrap">
        <h1 className="page-title">Available Cabs</h1>
        <div className="filters">
          <input
            placeholder="Search by car name"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
          <input
            placeholder="Search by car type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          />
          <button onClick={() => setSortAsc(!sortAsc)}>
            Sort Price: {sortAsc ? 'Low to High' : 'High to Low'}
          </button>
        </div>

        <div className="cab-grid">
          {filtered.map((car) => (
            <div className="cab-card" key={car._id}>
              <img
                src={car.carImage ? `http://localhost:8000${car.carImage}` : 'https://via.placeholder.com/300x160?text=Car'}
                alt={car.carname}
              />
              <p>🚗 <strong>Model:</strong> {car.carname}</p>
              <p><strong>Type:</strong> {car.cartype}</p>
              <p><strong>Car No:</strong> {car.carno}</p>
              <p><strong>Driver:</strong> {car.drivername}</p>
              <p><strong>Fare:</strong> ₹{car.price}/Km</p>
              <button className="card-btn book" onClick={() => navigate(`/bookcab/${car._id}`)}>
                Book Cab
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cabs;
