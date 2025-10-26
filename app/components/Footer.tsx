export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">درباره ما</h3>
            <p className="text-gray-300 text-sm">
              ارائه بهترین فیلم ها و سریال ها با کیفیت بالا و لینک های مستقیم دانلود
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/" className="hover:text-blue-300 transition-colors">خانه</a></li>
              <li><a href="/movies" className="hover:text-blue-300 transition-colors">فیلم ها</a></li>
              <li><a href="/series" className="hover:text-blue-300 transition-colors">سریال ها</a></li>
              <li><a href="/contact" className="hover:text-blue-300 transition-colors">تماس با ما</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">قوانین</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/privacy" className="hover:text-blue-300 transition-colors">حریم خصوصی</a></li>
              <li><a href="/terms" className="hover:text-blue-300 transition-colors">قوانین استفاده</a></li>
              <li><a href="/dmca" className="hover:text-blue-300 transition-colors">کپی رایت</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} کلیه حقوق محفوظ است
          </p>
        </div>
      </div>
    </footer>
  );
}