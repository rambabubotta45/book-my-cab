import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Anav from './Anav';

function Ahome() {
  const [stats, setStats] = useState({ users: 0, cabs: 0, bookings: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersRes, carsRes, bookingsRes] = await Promise.all([
        api.get('/users'),
        api.get('/cars'),
        api.get('/bookings'),
      ]);
      setStats({
        users: usersRes.data.length,
        cabs: carsRes.data.length,
        bookings: bookingsRes.data.length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const max = Math.max(stats.users, stats.cabs, stats.bookings, 1);
  const barHeight = (val) => `${(val / max) * 180}px`;

  return (
    <div>
      <Anav />
      <div className="dashboard-card">
        <h1 style={{ textAlign: 'center' }}>Dashboard</h1>
        <div className="stat-grid">
          <Link to="/users" className="stat-box">
            <h3>USERS</h3>
            <div className="value">{stats.users}</div>
          </Link>
          <Link to="/acabs" className="stat-box">
            <h3>CABS</h3>
            <div className="value">{stats.cabs}</div>
          </Link>
          <Link to="/bookings" className="stat-box">
            <h3>BOOKINGS</h3>
            <div className="value">{stats.bookings}</div>
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 60, height: 220, justifyContent: 'center', borderBottom: '1px solid #ddd' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ height: barHeight(stats.users), width: 50, background: '#FFB800' }} />
            <p>Users</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ height: barHeight(stats.cabs), width: 50, background: '#FFB800' }} />
            <p>Cabs</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ height: barHeight(stats.bookings), width: 50, background: '#FFB800' }} />
            <p>Bookings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ahome;
