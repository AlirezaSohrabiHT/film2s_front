import { useState, useEffect } from 'react';
import MovieCard from '../../components/MovieCard';
import Advertisement from '../../components/Advertisement';
import { getMovies } from '../../utils/api';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner">در حال بارگذاری فیلم ها...</div>
      </div>
    );
  }

  return (
    <div className="movies-page">
      <div className="container">
        <div className="page-header">
          <h1>تمامی فیلم ها</h1>
          <p>لیست کامل تمامی فیلم های موجود در سایت</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="جستجو در بین فیلم ها..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* In-content Advertisement */}
        <Advertisement 
          position="in-content"
          size="728x90"
        />

        <div className="movies-grid">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="no-results">
            <p>هیچ فیلمی با مشخصات جستجو شده یافت نشد.</p>
          </div>
        )}
      </div>
    </div>
  );
}