import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg glass-nav py-3 sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4" to={currentUser ? "/dashboard" : "/login"}>
          <i className="bi bi-mortarboard-fill text-primary" style={{ color: 'var(--accent-color)' }}></i>
          <span style={{ color: 'var(--text-primary)' }}>EduCareer<span className="text-primary" style={{ color: 'var(--accent-color)' }}>Hub</span></span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ outline: 'none', boxShadow: 'none' }}
        >
          <i className="bi bi-list fs-2" style={{ color: 'var(--text-primary)' }}></i>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2 mt-3 mt-lg-0">
            {currentUser ? (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 py-2 rounded-3 fw-semibold ${isActive ? 'text-primary' : 'text-secondary'}`} to="/dashboard">
                    <i className="bi bi-speedometer2 me-1"></i> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item ms-lg-2">
                  <span className="navbar-text px-3 py-1 rounded-pill fw-medium" style={{ fontSize: '0.9rem', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-color)' }}>
                    <i className="bi bi-person-circle me-1"></i> {currentUser.name.split(' ')[0]}
                  </span>
                </li>
                <li className="nav-item">
                  <button onClick={handleLogout} className="btn nav-link px-3 py-2 text-danger fw-semibold" style={{ border: 'none', background: 'transparent' }} type="button">
                    <i className="bi bi-box-arrow-right me-1"></i> Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 py-2 rounded-3 fw-semibold ${isActive ? 'text-primary' : 'text-secondary'}`} to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 py-2 rounded-3 fw-semibold ${isActive ? 'text-primary' : 'text-secondary'}`} to="/register">
                    Register
                  </NavLink>
                </li>
              </>
            )}
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
