import { Link, useNavigate } from 'react-router-dom';

function Unav() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="navbar">
      <div className="brand">Ucab App</div>
      <div className="links">
        <Link to="/uhome">Home</Link>
        <Link to="/cabs">Book Cab</Link>
        <Link to="/mybookings">My Booking</Link>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
        <span>({user.name})</span>
      </div>
    </div>
  );
}

export default Unav;
