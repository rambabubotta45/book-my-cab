import { Link, useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="navbar">
        <div className="brand">Cab Booking App</div>
        <div className="links">
          <Link to="/login">Login ▾</Link>
        </div>
      </div>

      <div className="hero">
        <h1>Your Ride, Your Way</h1>
        <p>Reliable. Fast. Affordable. Book cabs anytime, anywhere.</p>
        <button className="btn-primary" onClick={() => navigate('/login')}>
          Explore Services
        </button>
        <div>
          <svg className="hero-taxi" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-label="Taxi illustration">
            <rect x="20" y="50" width="160" height="40" rx="10" fill="#FDC500" />
            <rect x="45" y="25" width="110" height="35" rx="10" fill="#FDC500" />
            <rect x="70" y="15" width="45" height="16" rx="3" fill="#fff" />
            <text x="92" y="27" fontSize="9" textAnchor="middle" fill="#111">TAXI</text>
            <circle cx="55" cy="92" r="14" fill="#222" />
            <circle cx="145" cy="92" r="14" fill="#222" />
            <rect x="55" y="35" width="30" height="20" fill="#333" opacity="0.7" />
            <rect x="95" y="35" width="45" height="20" fill="#333" opacity="0.7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default Home;
