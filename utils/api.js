import axios from 'axios';

const API_BASE_URL = 'http://your-django-backend.com/api'; // Replace with your Django API URL

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getMovies = async () => {
  try {
    const response = await api.get('/movies/');
    return response.data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

export const getMovieBySlug = async (slug) => {
  try {
    const response = await api.get(`/movies/${slug}/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching movie:', error);
    throw error;
  }
};