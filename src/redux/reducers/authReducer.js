import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  REGISTER_SUCCESS,
  ADD_TO_FAVORITES,
  REMOVE_FROM_FAVORITES,
  ADD_TO_WATCHLIST,
  REMOVE_FROM_WATCHLIST,
} from '../types';

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return { ...state, loading: true, error: null };

    case LOGIN_SUCCESS:
    case REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: {
          ...action.payload,
          favorites: action.payload.favorites || [],
          watchlist: action.payload.watchlist || [],
        },
        error: null,
      };

    case LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        error: action.payload,
      };

    case LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };

    case ADD_TO_FAVORITES:
      return {
        ...state,
        user: {
          ...state.user,
          favorites: [...(state.user?.favorites || []), action.payload],
        },
      };

    case REMOVE_FROM_FAVORITES:
      return {
        ...state,
        user: {
          ...state.user,
          favorites: (state.user?.favorites || []).filter(
            (movie) => movie.id !== action.payload
          ),
        },
      };

    case ADD_TO_WATCHLIST:
      return {
        ...state,
        user: {
          ...state.user,
          watchlist: [...(state.user?.watchlist || []), action.payload],
        },
      };

    case REMOVE_FROM_WATCHLIST:
      return {
        ...state,
        user: {
          ...state.user,
          watchlist: (state.user?.watchlist || []).filter(
            (movie) => movie.id !== action.payload
          ),
        },
      };

    default:
      return state;
  }
};

export default authReducer;
