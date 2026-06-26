import axios from 'axios';

// ⚠️ Get your FREE API key from: https://www.themoviedb.org/settings/api
// 1. Create account at themoviedb.org
// 2. Go to Settings > API > Create > Developer
// 3. Copy your "API Key (v3 auth)" and paste below
const API_KEY = '019cb425f435950d3732d52dc2be6d32';
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Fetch popular movies
export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/popular', {
    params: { page },
  });
  return response.data;
};

// Search movies by query
export const searchMoviesApi = async (query, page = 1) => {
  const response = await tmdbApi.get('/search/movie', {
    params: { query, page },
  });
  return response.data;
};

// Fetch movie details by ID
export const getMovieDetails = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}`, {
    params: {
      append_to_response: 'credits,videos,similar',
    },
  });
  return response.data;
};

// Fetch trending movies
export const getTrendingMovies = async (timeWindow = 'week') => {
  const response = await tmdbApi.get(`/trending/movie/${timeWindow}`);
  return response.data;
};

// Fetch movie genres
export const getGenres = async () => {
  const response = await tmdbApi.get('/genre/movie/list');
  return response.data;
};

export default tmdbApi;
