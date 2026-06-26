import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, clearMovieDetails } from '../../redux/actions/movieActions';
import { addToFavorites, removeFromFavorites, addToWatchlist, removeFromWatchlist } from '../../redux/actions/authActions';
import { IMAGE_BASE_URL } from '../../services/tmdbApi';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';
import MovieCard from '../MovieCard/MovieCard';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedMovie, detailsLoading, detailsError } = useSelector((state) => state.movies);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
    return () => dispatch(clearMovieDetails());
  }, [dispatch, id]);

  const isFavorite = user?.favorites?.some((m) => m.id === selectedMovie?.id);
  const isInWatchlist = user?.watchlist?.some((m) => m.id === selectedMovie?.id);

  const handleFavoriteToggle = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (isFavorite) {
      dispatch(removeFromFavorites(selectedMovie.id));
    } else {
      dispatch(addToFavorites({
        id: selectedMovie.id,
        title: selectedMovie.title,
        poster_path: selectedMovie.poster_path,
        vote_average: selectedMovie.vote_average,
        release_date: selectedMovie.release_date,
      }));
    }
  };

  const handleWatchlistToggle = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (isInWatchlist) {
      dispatch(removeFromWatchlist(selectedMovie.id));
    } else {
      dispatch(addToWatchlist({
        id: selectedMovie.id,
        title: selectedMovie.title,
        poster_path: selectedMovie.poster_path,
        vote_average: selectedMovie.vote_average,
        release_date: selectedMovie.release_date,
      }));
    }
  };

  if (detailsLoading) return <Loader />;
  if (detailsError) return <ErrorMessage message={detailsError} onRetry={() => dispatch(fetchMovieDetails(id))} />;
  if (!selectedMovie) return null;

  const {
    title,
    poster_path,
    backdrop_path,
    overview,
    vote_average,
    vote_count,
    release_date,
    runtime,
    genres,
    spoken_languages,
    status,
    budget,
    revenue,
    tagline,
    credits,
    similar,
  } = selectedMovie;

  const backdropUrl = backdrop_path
    ? `${IMAGE_BASE_URL}/original${backdrop_path}`
    : null;
  const posterUrl = poster_path
    ? `${IMAGE_BASE_URL}/w500${poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';

  const cast = credits?.cast?.slice(0, 12) || [];
  const director = credits?.crew?.find((c) => c.job === 'Director');
  const similarMovies = similar?.results?.slice(0, 6) || [];

  const formatRuntime = (mins) => {
    if (!mins) return 'N/A';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  const formatCurrency = (amount) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="movie-details-page" id="movie-details">
      {/* Backdrop */}
      {backdropUrl && (
        <div className="details-backdrop" style={{ backgroundImage: `url(${backdropUrl})` }}>
          <div className="backdrop-overlay"></div>
        </div>
      )}

      <div className="container details-content">
        {/* Back button */}
        <button className="btn btn-back mb-4" onClick={() => navigate(-1)} id="btn-back">
          <i className="bi bi-arrow-left me-2"></i>Go Back
        </button>

        <div className="row g-4 g-lg-5">
          {/* Poster */}
          <div className="col-md-4 col-lg-3">
            <div className="details-poster-wrapper">
              <img src={posterUrl} alt={title} className="details-poster img-fluid rounded-4" id="movie-poster" />
            </div>
          </div>

          {/* Info */}
          <div className="col-md-8 col-lg-9">
            <div className="details-info">
              <h1 className="details-title" id="movie-title">{title}</h1>
              {tagline && <p className="details-tagline">"{tagline}"</p>}

              {/* Meta badges */}
              <div className="details-meta mb-4">
                <span className="meta-badge meta-rating">
                  <i className="bi bi-star-fill me-1"></i>
                  {vote_average?.toFixed(1)} <small>/ 10</small>
                </span>
                <span className="meta-badge meta-votes">
                  <i className="bi bi-people-fill me-1"></i>
                  {vote_count?.toLocaleString()} votes
                </span>
                {release_date && (
                  <span className="meta-badge meta-date">
                    <i className="bi bi-calendar3 me-1"></i>
                    {new Date(release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                )}
                <span className="meta-badge meta-runtime">
                  <i className="bi bi-clock me-1"></i>
                  {formatRuntime(runtime)}
                </span>
                <span className="meta-badge meta-status">
                  {status}
                </span>
              </div>

              {/* Genres */}
              {genres && genres.length > 0 && (
                <div className="details-genres mb-4" id="movie-genres">
                  {genres.map((genre) => (
                    <span key={genre.id} className="genre-pill">{genre.name}</span>
                  ))}
                </div>
              )}

              {/* Languages */}
              {spoken_languages && spoken_languages.length > 0 && (
                <div className="details-languages mb-3" id="movie-languages">
                  <strong><i className="bi bi-translate me-1"></i>Languages: </strong>
                  {spoken_languages.map((lang) => lang.english_name).join(', ')}
                </div>
              )}

              {/* Overview / Description */}
              <div className="details-overview mb-4" id="movie-description">
                <h5 className="section-heading">Overview</h5>
                <p>{overview || 'No overview available.'}</p>
              </div>

              {/* Director */}
              {director && (
                <div className="details-director mb-3">
                  <strong>Director: </strong>
                  <span className="director-name">{director.name}</span>
                </div>
              )}

              {/* Budget & Revenue */}
              <div className="details-financials mb-4">
                <div className="row g-3">
                  <div className="col-auto">
                    <div className="financial-item">
                      <span className="financial-label">Budget</span>
                      <span className="financial-value">{formatCurrency(budget)}</span>
                    </div>
                  </div>
                  <div className="col-auto">
                    <div className="financial-item">
                      <span className="financial-label">Revenue</span>
                      <span className="financial-value">{formatCurrency(revenue)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="details-actions mb-4">
                <button
                  className={`btn ${isFavorite ? 'btn-danger' : 'btn-outline-danger'} me-2`}
                  onClick={handleFavoriteToggle}
                  id="btn-favorite"
                >
                  <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'} me-1`}></i>
                  {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
                </button>
                <button
                  className={`btn ${isInWatchlist ? 'btn-success' : 'btn-outline-success'} me-2`}
                  onClick={handleWatchlistToggle}
                  id="btn-watchlist"
                >
                  <i className={`bi ${isInWatchlist ? 'bi-bookmark-fill' : 'bi-bookmark'} me-1`}></i>
                  {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cast Section */}
        {cast.length > 0 && (
          <div className="details-cast mt-5" id="movie-cast">
            <h4 className="section-heading mb-4">
              <i className="bi bi-people me-2"></i>Top Cast
            </h4>
            <div className="row g-3">
              {cast.map((actor) => (
                <div className="col-4 col-sm-3 col-md-2" key={actor.id}>
                  <div className="cast-card">
                    <div className="cast-img-wrapper">
                      <img
                        src={
                          actor.profile_path
                            ? `${IMAGE_BASE_URL}/w185${actor.profile_path}`
                            : 'https://via.placeholder.com/185x278?text=No+Image'
                        }
                        alt={actor.name}
                        className="cast-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="cast-info">
                      <p className="cast-name">{actor.name}</p>
                      <p className="cast-character">{actor.character}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <div className="details-similar mt-5 mb-5" id="similar-movies">
            <h4 className="section-heading mb-4">
              <i className="bi bi-film me-2"></i>Similar Movies
            </h4>
            <div className="row g-4">
              {similarMovies.map((movie) => (
                <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={movie.id}>
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
