import { useState, useEffect } from 'react';
import api from '../api/axios';
import Anav from './Anav';

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.delete(`/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Anav />
      <div className="page-wrap">
        <h1 className="page-title">My Booking</h1>
        {bookings.map((b) => (
          <div className="summary-card" key={b._id} style={{ marginBottom: 20 }}>
            <div className="field">
              <h4>Date</h4>
              <p>{b.bookeddate}</p>
            </div>
            <div className="field">
              <h4>Trip</h4>
              <p>{b.selectedPickupCity} → {b.selectedDropCity}</p>
            </div>
            <div className="field">
              <h4>Pickup</h4>
              <p>{b.pickuptime}, {b.pickupdate}</p>
            </div>
            <div className="field">
              <h4>Drop</h4>
              <p>{b.droptime}, {b.dropdate}</p>
            </div>
            <div className="field">
              <h4>Driver</h4>
              <p>{b.drivername}</p>
            </div>
            <div className="field">
              <h4>Car</h4>
              <p>{b.carname} ({b.cartype})</p>
            </div>
            <div className="field">
              <h4>Car No</h4>
              <p>{b.carno}</p>
            </div>
            <div className="field">
              <h4>Amount</h4>
              <p>₹{b.fare}</p>
            </div>
            <div className="field">
              <h4>Status</h4>
              <p className="status-way">{b.status}</p>
              <button className="icon-btn" onClick={() => handleCancel(b._id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookings;
