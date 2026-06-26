import {
  FETCH_POPULAR_MOVIES_REQUEST,
  FETCH_POPULAR_MOVIES_SUCCESS,
  FETCH_POPULAR_MOVIES_FAILURE,
  SEARCH_MOVIES_REQUEST,
  SEARCH_MOVIES_SUCCESS,
  SEARCH_MOVIES_FAILURE,
  CLEAR_SEARCH_RESULTS,
  FETCH_MOVIE_DETAILS_REQUEST,
  FETCH_MOVIE_DETAILS_SUCCESS,
  FETCH_MOVIE_DETAILS_FAILURE,
  CLEAR_MOVIE_DETAILS,
} from '../types';

import { getPopularMovies, searchMoviesApi, getMovieDetails } from '../../services/tmdbApi';

// Fetch popular movies thunk
export const fetchPopularMovies = (page = 1) => async (dispatch) => {
  dispatch({ type: FETCH_POPULAR_MOVIES_REQUEST });
  try {
    const data = await getPopularMovies(page);
    dispatch({
      type: FETCH_POPULAR_MOVIES_SUCCESS,
      payload: {
        movies: data.results,
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
      },
    });
  } catch (error) {
    dispatch({
      type: FETCH_POPULAR_MOVIES_FAILURE,
      payload: error.response?.data?.status_message || error.message,
    });
  }
};

// Search movies thunk
export const searchMovies = (query, page = 1) => async (dispatch) => {
  if (!query.trim()) {
    dispatch({ type: CLEAR_SEARCH_RESULTS });
    return;
  }
  dispatch({ type: SEARCH_MOVIES_REQUEST });
  try {
    const data = await searchMoviesApi(query, page);
    dispatch({
      type: SEARCH_MOVIES_SUCCESS,
      payload: {
        movies: data.results,
        query,
        page: data.page,
        totalPages: data.total_pages,
        totalResults: data.total_results,
      },
    });
  } catch (error) {
    dispatch({
      type: SEARCH_MOVIES_FAILURE,
      payload: error.response?.data?.status_message || error.message,
    });
  }
};

// Fetch movie details thunk
export const fetchMovieDetails = (movieId) => async (dispatch) => {
  dispatch({ type: FETCH_MOVIE_DETAILS_REQUEST });
  try {
    const data = await getMovieDetails(movieId);
    dispatch({
      type: FETCH_MOVIE_DETAILS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: FETCH_MOVIE_DETAILS_FAILURE,
      payload: error.response?.data?.status_message || error.message,
    });
  }
};

// Clear search results
export const clearSearchResults = () => ({
  type: CLEAR_SEARCH_RESULTS,
});

// Clear movie details
export const clearMovieDetails = () => ({
  type: CLEAR_MOVIE_DETAILS,
});
