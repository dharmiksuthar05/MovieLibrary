import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies, clearSearchResults } from '../../redux/actions/movieActions';
import MovieCard from '../MovieCard/MovieCard';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';

const MovieSearch = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const { searchResults, searchLoading, searchError, searchQuery, searchTotalResults } = useSelector(
    (state) => state.movies
  );

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length >= 2) {
        dispatch(searchMovies(query));
      } else if (query.trim().length === 0) {
        dispatch(clearSearchResults());
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query, dispatch]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    dispatch(clearSearchResults());
  };

  return (
    <div className="movie-search-page" id="movie-search">
      <div className="container">
        {/* Search Header */}
        <div className="search-header text-center mb-5">
          <h1 className="search-title">
            <span className="gradient-text">Search Movies</span>
          </h1>
          <p className="search-subtitle">
            Find your favorite movies from millions of titles
          </p>
        </div>

        {/* Search Input */}
        <div className="search-input-wrapper mx-auto mb-5">
          <div className="search-input-container">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search for movies..."
              value={query}
              onChange={handleInputChange}
              autoFocus
              id="search-input"
            />
            {query && (
              <button className="btn-clear-search" onClick={handleClear} id="btn-clear-search">
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>

        {/* Search Info */}
        {searchQuery && searchTotalResults > 0 && (
          <div className="search-info mb-4" id="search-info">
            <p className="text-muted">
              Found <strong>{searchTotalResults.toLocaleString()}</strong> results for{' '}
              <strong>"{searchQuery}"</strong>
            </p>
          </div>
        )}

        {/* Loading */}
        {searchLoading && <Loader />}

        {/* Error */}
        {searchError && (
          <ErrorMessage
            message={searchError}
            onRetry={() => dispatch(searchMovies(query))}
          />
        )}

        {/* Results */}
        {!searchLoading && searchResults.length > 0 && (
          <div className="row g-4" id="search-results-grid">
            {searchResults.map((movie, index) => (
              <div
                className="col-6 col-sm-4 col-md-3 col-lg-3 col-xl-2"
                key={`${movie.id}-${index}`}
              >
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        )}

        {/* No results */}
        {!searchLoading && searchQuery && searchResults.length === 0 && !searchError && (
          <div className="no-results text-center mt-5" id="no-results">
            <div className="no-results-icon mb-3">🎭</div>
            <h4>No movies found</h4>
            <p className="text-muted">
              Try a different search term or check for typos
            </p>
          </div>
        )}

        {/* Initial state */}
        {!searchQuery && !searchLoading && (
          <div className="search-initial text-center mt-5" id="search-initial">
            <div className="search-initial-icon mb-3">🔍</div>
            <h4>Start typing to search</h4>
            <p className="text-muted">
              Search results will appear as you type
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieSearch;
