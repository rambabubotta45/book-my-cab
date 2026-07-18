import { useState, useEffect } from 'react';
import api from '../api/axios';
import Unav from './Unav';

function Mybookings() {
  const [bookings, setBookings] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get(`/bookings/user/${user.id}`);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Unav />
      <div className="page-wrap">
        <h1 className="page-title">My Bookings</h1>
        {bookings.length === 0 && <p style={{ textAlign: 'center' }}>No bookings yet.</p>}
        {bookings.map((b) => (
          <div className="summary-card" key={b._id} style={{ marginBottom: 20 }}>
            <div className="field">
              <h4>Cab Booked Date</h4>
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
              <p>{b.carname}</p>
            </div>
            <div className="field">
              <h4>Car Type</h4>
              <p>{b.cartype}</p>
            </div>
            <div className="field">
              <h4>Car No</h4>
              <p>{b.carno}</p>
            </div>
            <div className="field">
              <h4>Amount Paid</h4>
              <p>₹{b.fare}</p>
            </div>
            <div className="field">
              <h4>Status</h4>
              <p className="status-way">{b.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Mybookings;
