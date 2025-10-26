import Advertisement from "./components/Advertisement";
import MovieCard from "./components/MovieCard";

// Mock data - replace with actual API calls
const featuredMovies = [
  {
    id: 1,
    title: "اینتراستلار",
    year: 2014,
    description: "داستان گروهی از فضانوردان که از طریق کرم چاله سفر می‌کنند تا سیاره‌ای جدید برای بشریت پیدا کنند.",
    poster: "/images/interstellar.jpg",
    quality: "1080p",
    downloadCount: 3
  },
  {
    id: 2,
    title: "شوالیه تاریکی",
    year: 2008,
    description: "باتمن باید با جوکر، یک جنایتکار دیوانه که می‌خواهد شهر گاتهام را نابود کند، مبارزه کند.",
    poster: "/images/dark-knight.jpg",
    quality: "4K",
    downloadCount: 4
  },
  {
    id: 3,
    title: "پدرخوانده",
    year: 1972,
    description: "داستان خانواده مافیایی کورلئونه و انتقال قدرت از پدر به پسر.",
    poster: "/images/godfather.jpg",
    quality: "1080p",
    downloadCount: 2
  },
  {
    id: 4,
    title: "پالپ فیکشن",
    year: 1994,
    description: "چند داستان به هم پیوسته از جنایت و خشونت در لس آنجلس.",
    poster: "/images/pulp-fiction.jpg",
    quality: "720p",
    downloadCount: 3
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            به بزرگترین آرشیو فیلم خوش آمدید
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            دانلود رایگان فیلم و سریال با بهترین کیفیت و لینک های مستقیم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/movies" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              مشاهده فیلم ها
            </a>
            <a 
              href="/series" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              مشاهده سریال ها
            </a>
          </div>
        </div>
      </section>

      {/* In-content Advertisement */}
      <div className="container mx-auto px-4">
        <Advertisement position="in-content" size="۷۲۸ × ۹۰" />
      </div>

      {/* Featured Movies Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            فیلم های برتر
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          
          {/* View All Movies Button */}
          <div className="text-center mt-12">
            <a 
              href="/movies"
              className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-600 hover:text-white transition-colors"
            >
              مشاهده تمام فیلم ها
            </a>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">۵۰۰+</div>
              <div className="text-gray-300">فیلم منتشر شده</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">۲۰۰+</div>
              <div className="text-gray-300">سریال کامل</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">۱۰۰۰+</div>
              <div className="text-gray-300">لینک دانلود</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-red-400 mb-2">۲۴/۷</div>
              <div className="text-gray-300">پشتیبانی آنلاین</div>
            </div>
          </div>
        </div>
      </section>

      {/* Another Advertisement */}
      <div className="container mx-auto px-4 pb-8">
        <Advertisement position="in-content" size="۷۲۸ × ۹۰" />
      </div>
    </div>
  );
}