import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromFavorites, removeFromWatchlist } from '../../redux/actions/authActions';
import { IMAGE_BASE_URL } from '../../services/tmdbApi';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const { name, email, favorites = [], watchlist = [] } = user;

  return (
    <div className="profile-page" id="profile-page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header mb-5">
          <div className="profile-avatar">
            <span className="avatar-text">{name?.charAt(0)?.toUpperCase()}</span>
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{name}</h2>
            <p className="profile-email">
              <i className="bi bi-envelope me-2"></i>{email}
            </p>
            <div className="profile-stats d-flex gap-4">
              <div className="stat-item">
                <span className="stat-number">{favorites.length}</span>
                <span className="stat-label">Favorites</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{watchlist.length}</span>
                <span className="stat-label">Watchlist</span>
              </div>
            </div>
          </div>
        </div>

        {/* Favorites Section */}
        <div className="profile-section mb-5" id="favorites-section">
          <h3 className="section-heading mb-4">
            <i className="bi bi-heart-fill text-danger me-2"></i>
            My Favorites
          </h3>
          {favorites.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon mb-3">💔</div>
              <p className="text-muted">No favorite movies yet. Start exploring and add some!</p>
              <Link to="/" className="btn btn-primary btn-sm">
                <i className="bi bi-compass me-1"></i>Explore Movies
              </Link>
            </div>
          ) : (
            <div className="row g-3">
              {favorites.map((movie) => (
                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={movie.id}>
                  <div className="profile-movie-card">
                    <Link to={`/movie/${movie.id}`}>
                      <img
                        src={
                          movie.poster_path
                            ? `${IMAGE_BASE_URL}/w300${movie.poster_path}`
                            : 'https://via.placeholder.com/300x450?text=No+Poster'
                        }
                        alt={movie.title}
                        className="profile-movie-img"
                      />
                    </Link>
                    <div className="profile-movie-info">
                      <p className="profile-movie-title">{movie.title}</p>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => dispatch(removeFromFavorites(movie.id))}
                      >
                        <i className="bi bi-x-lg me-1"></i>Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Watchlist Section */}
        <div className="profile-section mb-5" id="watchlist-section">
          <h3 className="section-heading mb-4">
            <i className="bi bi-bookmark-fill text-success me-2"></i>
            My Watchlist
          </h3>
          {watchlist.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon mb-3">📋</div>
              <p className="text-muted">Your watchlist is empty. Add movies you want to watch!</p>
              <Link to="/" className="btn btn-primary btn-sm">
                <i className="bi bi-compass me-1"></i>Explore Movies
              </Link>
            </div>
          ) : (
            <div className="row g-3">
              {watchlist.map((movie) => (
                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={movie.id}>
                  <div className="profile-movie-card">
                    <Link to={`/movie/${movie.id}`}>
                      <img
                        src={
                          movie.poster_path
                            ? `${IMAGE_BASE_URL}/w300${movie.poster_path}`
                            : 'https://via.placeholder.com/300x450?text=No+Poster'
                        }
                        alt={movie.title}
                        className="profile-movie-img"
                      />
                    </Link>
                    <div className="profile-movie-info">
                      <p className="profile-movie-title">{movie.title}</p>
                      <button
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => dispatch(removeFromWatchlist(movie.id))}
                      >
                        <i className="bi bi-x-lg me-1"></i>Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
