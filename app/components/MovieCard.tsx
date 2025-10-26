interface Movie {
  id: number;
  title: string;
  year: number;
  description: string;
  poster?: string;
  quality: string;
  downloadCount: number;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow movie-card">
      {/* Movie Poster */}
      <div className="relative h-64 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
        <div className="text-gray-600 text-center">
          <div className="text-4xl mb-2">🎬</div>
          <p className="text-sm">تصویر فیلم</p>
        </div>
        <div className="absolute top-3 left-3 bg-blue-500 text-white px-2 py-1 rounded text-sm">
          {movie.quality}
        </div>
      </div>
      
      {/* Movie Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-2">{movie.title}</h3>
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-600 text-sm">{movie.year}</span>
          <span className="text-green-600 text-sm">{movie.downloadCount} لینک دانلود</span>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {movie.description}
        </p>
        <a 
          href={`/movies/${movie.id}`}
          className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          مشاهده و دانلود
        </a>
      </div>
    </div>
  );
}