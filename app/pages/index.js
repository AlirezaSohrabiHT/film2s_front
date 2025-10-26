import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import Advertisement from '../components/Advertisement';
import { getMovies } from '../utils/api';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data.slice(0, 12)); // Show first 12 movies
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>به بزرگترین آرشیو فیلم و سریال خوش آمدید</h1>
            <p>دانلود رایگان فیلم و سریال با بهترین کیفیت و لینک های مستقیم</p>
          </div>
        </div>
      </section>

      {/* In-content Advertisement */}
      <Advertisement 
        position="in-content"
        size="728x90"
      />

      <section className="featured-movies">
        <div className="container">
          <h2 className="section-title">فیلم های برتر</h2>
          
          <div className="movies-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Sidebar Advertisement (simulated) */}
      <div className="sidebar-ads">
        <Advertisement 
          position="sidebar"
          size="300x600"
        />
      </div>
    </div>
  );
}