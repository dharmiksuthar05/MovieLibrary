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

// Simulated user database (in-memory)
const usersDB = [];

// Helper to load user from localStorage
const loadUserFromStorage = () => {
  try {
    const user = localStorage.getItem('movieApp_user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

// Helper to save user to localStorage
const saveUserToStorage = (user) => {
  localStorage.setItem('movieApp_user', JSON.stringify(user));
};

// Helper to clear user from localStorage
const clearUserFromStorage = () => {
  localStorage.removeItem('movieApp_user');
};

// Register action
export const register = (name, email, password) => (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  // Simulate async registration
  setTimeout(() => {
    const existingUser = usersDB.find((u) => u.email === email);
    if (existingUser) {
      dispatch({
        type: LOGIN_FAILURE,
        payload: 'An account with this email already exists.',
      });
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      favorites: [],
      watchlist: [],
    };
    usersDB.push({ ...newUser, password });
    saveUserToStorage(newUser);

    dispatch({ type: REGISTER_SUCCESS, payload: newUser });
  }, 800);
};

// Login action
export const login = (email, password) => (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  // Simulate async login
  setTimeout(() => {
    // Check stored users or use demo credentials
    if (email === 'demo@movie.com' && password === 'demo123') {
      const demoUser = {
        id: 'demo-001',
        name: 'Demo User',
        email: 'demo@movie.com',
        favorites: [],
        watchlist: [],
      };
      saveUserToStorage(demoUser);
      dispatch({ type: LOGIN_SUCCESS, payload: demoUser });
      return;
    }

    const user = usersDB.find((u) => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      saveUserToStorage(userWithoutPassword);
      dispatch({ type: LOGIN_SUCCESS, payload: userWithoutPassword });
    } else {
      dispatch({
        type: LOGIN_FAILURE,
        payload: 'Invalid email or password. Try demo@movie.com / demo123',
      });
    }
  }, 800);
};

// Logout action
export const logout = () => (dispatch) => {
  clearUserFromStorage();
  dispatch({ type: LOGOUT });
};

// Check if user is already logged in (from localStorage)
export const checkAuth = () => (dispatch) => {
  const user = loadUserFromStorage();
  if (user) {
    dispatch({ type: LOGIN_SUCCESS, payload: user });
  }
};

// Add movie to favorites
export const addToFavorites = (movie) => (dispatch, getState) => {
  dispatch({ type: ADD_TO_FAVORITES, payload: movie });
  const { auth } = getState();
  if (auth.user) {
    saveUserToStorage({ ...auth.user, favorites: auth.user.favorites });
  }
};

// Remove movie from favorites
export const removeFromFavorites = (movieId) => (dispatch, getState) => {
  dispatch({ type: REMOVE_FROM_FAVORITES, payload: movieId });
  const { auth } = getState();
  if (auth.user) {
    saveUserToStorage({ ...auth.user, favorites: auth.user.favorites });
  }
};

// Add movie to watchlist
export const addToWatchlist = (movie) => (dispatch, getState) => {
  dispatch({ type: ADD_TO_WATCHLIST, payload: movie });
  const { auth } = getState();
  if (auth.user) {
    saveUserToStorage({ ...auth.user, watchlist: auth.user.watchlist });
  }
};

// Remove movie from watchlist
export const removeFromWatchlist = (movieId) => (dispatch, getState) => {
  dispatch({ type: REMOVE_FROM_WATCHLIST, payload: movieId });
  const { auth } = getState();
  if (auth.user) {
    saveUserToStorage({ ...auth.user, watchlist: auth.user.watchlist });
  }
};
