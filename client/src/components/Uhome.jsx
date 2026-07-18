import { Link } from 'react-router-dom';
import Unav from './Unav';

function Uhome() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div>
      <Unav />
      <div className="hero">
        <h1>Welcome back, {user.name || 'Rider'}!</h1>
        <p>Where would you like to go today?</p>
        <Link to="/cabs">
          <button className="btn-primary">Book a Cab</button>
        </Link>
        <div style={{ marginTop: 20 }}>
          <Link to="/mybookings">View My Bookings →</Link>
        </div>
      </div>
    </div>
  );
}

export default Uhome;
