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

const initialState = {
  popularMovies: [],
  searchResults: [],
  selectedMovie: null,
  loading: false,
  detailsLoading: false,
  searchLoading: false,
  error: null,
  searchError: null,
  detailsError: null,
  searchQuery: '',
  currentPage: 1,
  totalPages: 1,
  totalResults: 0,
  searchPage: 1,
  searchTotalPages: 1,
  searchTotalResults: 0,
};

const movieReducer = (state = initialState, action) => {
  switch (action.type) {
    // Popular movies
    case FETCH_POPULAR_MOVIES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_POPULAR_MOVIES_SUCCESS:
      return {
        ...state,
        loading: false,
        popularMovies:
          action.payload.page === 1
            ? action.payload.movies
            : [...state.popularMovies, ...action.payload.movies],
        currentPage: action.payload.page,
        totalPages: action.payload.totalPages,
        totalResults: action.payload.totalResults,
        error: null,
      };
    case FETCH_POPULAR_MOVIES_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // Search movies
    case SEARCH_MOVIES_REQUEST:
      return { ...state, searchLoading: true, searchError: null };
    case SEARCH_MOVIES_SUCCESS:
      return {
        ...state,
        searchLoading: false,
        searchResults:
          action.payload.page === 1
            ? action.payload.movies
            : [...state.searchResults, ...action.payload.movies],
        searchQuery: action.payload.query,
        searchPage: action.payload.page,
        searchTotalPages: action.payload.totalPages,
        searchTotalResults: action.payload.totalResults,
        searchError: null,
      };
    case SEARCH_MOVIES_FAILURE:
      return { ...state, searchLoading: false, searchError: action.payload };
    case CLEAR_SEARCH_RESULTS:
      return {
        ...state,
        searchResults: [],
        searchQuery: '',
        searchPage: 1,
        searchTotalPages: 1,
        searchTotalResults: 0,
        searchError: null,
      };

    // Movie details
    case FETCH_MOVIE_DETAILS_REQUEST:
      return { ...state, detailsLoading: true, detailsError: null };
    case FETCH_MOVIE_DETAILS_SUCCESS:
      return {
        ...state,
        detailsLoading: false,
        selectedMovie: action.payload,
        detailsError: null,
      };
    case FETCH_MOVIE_DETAILS_FAILURE:
      return { ...state, detailsLoading: false, detailsError: action.payload };
    case CLEAR_MOVIE_DETAILS:
      return { ...state, selectedMovie: null, detailsError: null };

    default:
      return state;
  }
};

export default movieReducer;
