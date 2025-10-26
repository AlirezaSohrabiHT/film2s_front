import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import QualityTabs from '../../components/QualityTabs';
import Advertisement from '../../components/Advertisement';
import { getMovieBySlug } from '../../utils/api';

export default function MovieDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!slug) return;

      try {
        const data = await getMovieBySlug(slug);
        setMovie(data);
      } catch (error) {
        console.error('Error fetching movie:', error);
        router.push('/404');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [slug, router]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner">در حال بارگذاری فیلم...</div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="error">
        <h2>فیلم مورد نظر یافت نشد</h2>
      </div>
    );
  }

  // Organize download links by quality
  const downloadLinks = {};
  movie.download_links?.forEach(link => {
    if (!downloadLinks[link.quality]) {
      downloadLinks[link.quality] = [];
    }
    downloadLinks[link.quality].push(link);
  });

  return (
    <div className="movie-detail-page">
      <div className="container">
        <div className="movie-header">
          <div className="movie-poster">
            {movie.poster ? (
              <Image
                src={movie.poster}
                alt={movie.title}
                width={400}
                height={600}
                layout="responsive"
              />
            ) : (
              <div className="poster-placeholder-large">
                <span>بدون تصویر</span>
              </div>
            )}
          </div>

          <div className="movie-info">
            <h1>{movie.title}</h1>
            
            {movie.year && (
              <div className="movie-year">سال تولید: {movie.year}</div>
            )}

            <div className="movie-description">
              <h3>خلاصه داستان:</h3>
              <p>{movie.description}</p>
            </div>

            {movie.tags_list && movie.tags_list.length > 0 && (
              <div className="movie-tags">
                <h3>ژانر:</h3>
                <div className="tags">
                  {movie.tags_list.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* In-content Advertisement */}
        <Advertisement 
          position="in-content"
          size="728x90"
        />

        {/* Download Section */}
        <section className="download-section">
          <h2>لینک های دانلود</h2>
          <p className="section-description">
            لینک های مستقیم دانلود با کیفیت های مختلف
          </p>

          <QualityTabs downloadLinks={downloadLinks} />
        </section>

        {/* Additional Links */}
        {movie.links && movie.links.length > 0 && (
          <section className="additional-links">
            <h2>لینک های مرتبط</h2>
            <div className="links-grid">
              {movie.links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="additional-link"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}