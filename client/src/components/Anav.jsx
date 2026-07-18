import { Link, useNavigate } from 'react-router-dom';

function Anav() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    navigate('/alogin');
  };

  return (
    <div className="navbar">
      <div className="brand">UCab App</div>
      <div className="links">
        <Link to="/ahome">Home</Link>
        <Link to="/users">Users</Link>
        <Link to="/acabs">Cabs</Link>
        <Link to="/addcar">AddCab</Link>
        <button className="logout-btn" onClick={handleLogout}>(Logout)</button>
      </div>
    </div>
  );
}

export default Anav;
