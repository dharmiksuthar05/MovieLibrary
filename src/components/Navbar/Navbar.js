import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/actions/authActions';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" id="main-navbar">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/" id="navbar-brand">
          <span className="brand-icon me-2">🎬</span>
          <span className="brand-text">
            <span className="brand-movie">Movie</span>
            <span className="brand-lib">Library</span>
          </span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          id="navbar-toggler"
        >
          <span className={`toggler-icon ${isOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/') ? 'active' : ''}`}
                to="/"
                onClick={() => setIsOpen(false)}
                id="nav-link-home"
              >
                <i className="bi bi-fire me-1"></i>Popular
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/search') ? 'active' : ''}`}
                to="/search"
                onClick={() => setIsOpen(false)}
                id="nav-link-search"
              >
                <i className="bi bi-search me-1"></i>Search
              </Link>
            </li>
            {isAuthenticated && (
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  id="nav-link-profile"
                >
                  <i className="bi bi-person-circle me-1"></i>Profile
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-3">
                <span className="user-greeting d-none d-md-inline">
                  <span className="greeting-hello">Hello,</span>{' '}
                  <span className="greeting-name">{user?.name}</span>
                </span>
                <button
                  className="btn btn-outline-danger btn-sm nav-btn-logout"
                  onClick={handleLogout}
                  id="btn-logout"
                >
                  <i className="bi bi-box-arrow-right me-1"></i>Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="btn btn-primary btn-sm nav-btn-login"
                onClick={() => setIsOpen(false)}
                id="btn-login"
              >
                <i className="bi bi-box-arrow-in-right me-1"></i>Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
