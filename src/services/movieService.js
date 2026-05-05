import axios from 'axios';

export const API_KEY = process.env.EXPO_PUBLIC_API_KEY;
export const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const FALLBACK_IMAGE = 'https://via.placeholder.com/500x750?text=No+Image';

const movieApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const movieService = {
  getTrendingMovies: async (page = 1) => {
    try {
      const response = await movieApi.get('/trending/movie/day', {
        params: { page },
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching trending movies:', error);
      return [];
    }
  },

  getNowPlayingMovies: async (page = 1) => {
    try {
      const response = await movieApi.get('/movie/now_playing', {
        params: { page },
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      return [];
    }
  },

  getTopRatedMovies: async (page = 1) => {
    try {
      const response = await movieApi.get('/movie/top_rated', {
        params: { page },
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      return [];
    }
  },

  searchMovies: async (query, page = 1) => {
    if (!query) return [];
    try {
      const response = await movieApi.get('/search/movie', {
        params: { query, page },
      });
      return response.data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      return [];
    }
  },

  getMovieDetails: async (id) => {
    try {
      const response = await movieApi.get(`/movie/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return null;
    }
  },
};
