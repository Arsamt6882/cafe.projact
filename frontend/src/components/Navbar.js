import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          ☕ cafe coco
        </Link>

        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>☰</button>

        <div style={{ ...styles.links, ...(menuOpen ? styles.linksOpen : {}) }}>
          <Link to="/" style={styles.link} onClick={() => setMenuOpen(false)}>خانه</Link>
          <Link to="/menu" style={styles.link} onClick={() => setMenuOpen(false)}>منو</Link>
          <Link to="/survey" style={styles.link} onClick={() => setMenuOpen(false)}>نظرسنجی</Link>
          <Link to="/club" style={styles.link} onClick={() => setMenuOpen(false)}>باشگاه مشتریان</Link>
          <Link to="/reservation" style={styles.link} onClick={() => setMenuOpen(false)}>رزرو میز</Link>
          {user ? (
            <>
              <span style={styles.username}>👤 {user.first_name || user.username}</span>
              <button style={styles.logoutBtn} onClick={handleLogout}>خروج</button>
            </>
          ) : (
            <Link to="/login" style={styles.loginBtn} onClick={() => setMenuOpen(false)}>ورود / ثبت‌نام</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: '#2c1810',
    padding: '0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  brand: {
    color: '#d4a054',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none',
    padding: '15px 0',
    letterSpacing: '1px',
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#d4a054',
    fontSize: '1.5rem',
    cursor: 'pointer',
    padding: '10px',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    flexWrap: 'wrap',
  },
  linksOpen: { display: 'flex', flexDirection: 'column', width: '100%', padding: '10px 0' },
  link: {
    color: '#f0e0c8',
    textDecoration: 'none',
    padding: '8px 12px',
    borderRadius: '5px',
    fontSize: '0.9rem',
    transition: 'background 0.2s',
  },
  username: { color: '#d4a054', padding: '8px 12px', fontSize: '0.9rem' },
  loginBtn: {
    backgroundColor: '#d4a054',
    color: '#2c1810',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  logoutBtn: {
    backgroundColor: 'transparent',
    color: '#f0e0c8',
    border: '1px solid #d4a054',
    padding: '7px 15px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
};
