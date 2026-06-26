import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import { checkAuth } from './redux/actions/authActions';

// Components
import Navbar from './components/Navbar/Navbar';
import MovieList from './components/MovieList/MovieList';
import MovieDetails from './components/MovieDetails/MovieDetails';
import MovieSearch from './components/MovieSearch/MovieSearch';
import Login from './components/Auth/Login';
import Profile from './components/Auth/Profile';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';

// Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Check auth on app load
store.dispatch(checkAuth());

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app" id="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<MovieList />} />
              <Route path="/search" element={<MovieSearch />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
            </Routes>
          </main>
          <footer className="app-footer" id="app-footer">
            <div className="container text-center">
              <p className="mb-0">
                <span className="footer-brand">🎬 Movie Library</span> &mdash; Powered by{' '}
                <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="footer-link">
                  TMDb API
                </a>
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
