import React, { useEffect, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPopularMovies } from '../../redux/actions/movieActions';
import MovieCard from '../MovieCard/MovieCard';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';

const MovieList = () => {
  const dispatch = useDispatch();
  const { popularMovies, loading, error, currentPage, totalPages } = useSelector(
    (state) => state.movies
  );
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchPopularMovies(1));
  }, [dispatch]);

  const loadMore = useCallback(() => {
    if (page < totalPages && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      dispatch(fetchPopularMovies(nextPage));
    }
  }, [dispatch, page, totalPages, loading]);

  if (loading && popularMovies.length === 0) {
    return <Loader />;
  }

  if (error && popularMovies.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => dispatch(fetchPopularMovies(1))}
      />
    );
  }

  return (
    <div className="movie-list-container" id="movie-list">
      {/* Hero Section */}
      <div className="hero-section mb-5">
        <div className="hero-content text-center">
          <h1 className="hero-title">
            <span className="gradient-text">Popular Movies</span>
          </h1>
          <p className="hero-subtitle">
            Discover the most trending and popular movies right now
          </p>
        </div>
      </div>

      {/* Movie Grid */}
      <div className="container">
        <div className="row g-4" id="popular-movies-grid">
          {popularMovies.map((movie, index) => (
            <div
              className="col-6 col-sm-4 col-md-3 col-lg-3 col-xl-2"
              key={`${movie.id}-${index}`}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        {/* Load More */}
        {currentPage < totalPages && (
          <div className="text-center mt-5 mb-4">
            <button
              className="btn btn-load-more"
              onClick={loadMore}
              disabled={loading}
              id="btn-load-more"
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Loading...
                </>
              ) : (
                <>
                  Load More Movies
                  <i className="bi bi-arrow-down-circle ms-2"></i>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieList;
