import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../../services/tmdbApi';

const MovieCard = ({ movie }) => {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  const getRatingColor = (rating) => {
    const num = parseFloat(rating);
    if (num >= 7) return 'rating-high';
    if (num >= 5) return 'rating-medium';
    return 'rating-low';
  };

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'N/A';

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link" id={`movie-card-${movie.id}`}>
      <div className="movie-card">
        <div className="movie-card-poster">
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie-card-img"
            loading="lazy"
          />
          <div className="movie-card-overlay">
            <div className="overlay-content">
              <span className="play-icon">
                <i className="bi bi-play-circle-fill"></i>
              </span>
              <span className="view-details">View Details</span>
            </div>
          </div>
          <div className={`movie-rating-badge ${getRatingColor(rating)}`}>
            <i className="bi bi-star-fill me-1"></i>
            {rating}
          </div>
        </div>
        <div className="movie-card-body">
          <h6 className="movie-card-title" title={movie.title}>
            {movie.title}
          </h6>
          <span className="movie-card-year">{year}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
