import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Unav from './Unav';

const STATES = ['Delhi', 'Maharashtra', 'Karnataka', 'Uttar Pradesh', 'Rajasthan'];
const CITIES = {
  Delhi: ['New Delhi', 'Noida'],
  Maharashtra: ['Mumbai', 'Pune'],
  Karnataka: ['Bengaluru', 'Mysuru'],
  'Uttar Pradesh': ['Lucknow', 'Noida'],
  Rajasthan: ['Jaipur', 'Udaipur'],
};

function BookCab() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [form, setForm] = useState({
    selectedPickupState: '',
    selectedPickupCity: '',
    selectedDropState: '',
    selectedDropCity: '',
    pickupdate: '',
    pickuptime: '',
    dropdate: '',
    droptime: '',
  });
  const [fare, setFare] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCalculateFare = () => {
    // Simple placeholder distance-based estimate
    setFare(Math.floor(Math.random() * 1500) + 500);
  };

  const handleBook = async () => {
    try {
      await api.post('/bookings', {
        ...form,
        carId: id,
        userId: user.id,
        userName: user.name,
      });
      setMessage('Ride booked successfully!');
      setTimeout(() => navigate('/mybookings'), 1200);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div>
      <Unav />
      <div className="booking-card">
        <h1>Book a Ride</h1>

        <h3>Pickup Location</h3>
        <div className="row-2">
          <select name="selectedPickupState" value={form.selectedPickupState} onChange={handleChange}>
            <option value="">Select State</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select name="selectedPickupCity" value={form.selectedPickupCity} onChange={handleChange}>
            <option value="">Select City</option>
            {(CITIES[form.selectedPickupState] || []).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <h3>Drop Location</h3>
        <div className="row-2">
          <select name="selectedDropState" value={form.selectedDropState} onChange={handleChange}>
            <option value="">Select State</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select name="selectedDropCity" value={form.selectedDropCity} onChange={handleChange}>
            <option value="">Select City</option>
            {(CITIES[form.selectedDropState] || []).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="field-block">
          <label className="field-label">Pickup Date</label>
          <input type="date" name="pickupdate" value={form.pickupdate} onChange={handleChange} />
        </div>
        <div className="field-block">
          <label className="field-label">Pickup Time</label>
          <input type="time" name="pickuptime" value={form.pickuptime} onChange={handleChange} />
        </div>
        <div className="field-block">
          <label className="field-label">Drop Date</label>
          <input type="date" name="dropdate" value={form.dropdate} onChange={handleChange} />
        </div>
        <div className="field-block">
          <label className="field-label">Drop Time</label>
          <input type="time" name="droptime" value={form.droptime} onChange={handleChange} />
        </div>

        {fare !== null && <p style={{ textAlign: 'center', fontWeight: 700 }}>Estimated Fare: ₹{fare}</p>}
        {message && <p style={{ textAlign: 'center' }}>{message}</p>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn-block btn-yellow" onClick={handleCalculateFare}>Calculate Fare</button>
          <button className="btn-block" style={{ background: '#FF9900' }} onClick={handleBook}>Book Ride</button>
        </div>
      </div>
    </div>
  );
}

export default BookCab;
