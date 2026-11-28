import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, SearchX, Search, AlertCircle, } from 'lucide-react';
import BookCard from '../components/BookCard'; 
import { useBooks } from '../features/books/hooks/useBooks'; // ایمپورت هوک جدید

const categories = ['همه', 'رمان', 'روانشناسی', 'تاریخ', 'فلسفه', 'شعر', 'کودک', 'علمی'];
const conditions = ['همه', 'نو', 'در حد نو', 'کارکرده', 'دارای خط‌خوردگی'];

export default function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // دریافت دیتای واقعی از دیتابیس
  const { data: books = [], isLoading, isError } = useBooks();

  // استیت‌های فیلتر
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  
  const activeCategory = searchParams.get('category') || 'همه';
  const activeCondition = searchParams.get('condition') || 'همه';
  const searchQuery = searchParams.get('q') || '';

  // اسکرول به بالا هنگام تغییر فیلترها
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory, activeCondition, searchQuery]);

  // اعمال فیلترها روی دیتای واقعی
  const filteredBooks = books.filter((book) => {
    // اگر فیلد category در دیتابیس شما هست، این شرط رو نگه دار
    const matchCategory = activeCategory === 'همه' || book.category === activeCategory; 
    const matchCondition = activeCondition === 'همه' || book.condition === activeCondition;
    
    // جستجو در عنوان و نویسنده
    const matchSearch = 
      book.title.includes(searchQuery) || 
      book.author.includes(searchQuery);

    return matchCategory && matchCondition && matchSearch;
  });

  const handleFilterChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'همه') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      
      {/* هدر صفحه */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.3em] text-cyan-900/60 font-bold uppercase mb-2">
            کتابخانه
          </p>
          <h1 className="text-[28px] md:text-[40px] font-black text-black leading-tight">
            {searchQuery ? `نتایج جستجو برای "${searchQuery}"` : 'همه کتاب‌ها'}
          </h1>
          {!isLoading && !isError && (
            <p className="text-[14px] text-cyan-900/60 mt-2">
              {filteredBooks.length} کتاب برای تبادل پیدا شد.
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* مرتب‌سازی */}
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-cyan-900/20 text-black text-[13px] font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer hover:border-cyan-900 transition-colors"
          >
            <option value="newest">جدیدترین</option>
            <option value="popular">محبوب‌ترین</option>
            <option value="cheapest">نزدیک‌ترین</option>
          </select>

          {/* دکمه فیلتر (موبایل) */}
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden flex items-center gap-2 bg-cyan-900 text-white px-5 py-2.5 rounded-xl text-[13px] font-bold"
          >
            <SlidersHorizontal className="w-4 h-4" />
            فیلترها
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* سایدبار فیلترها (دسکتاپ) */}
        <aside className={`md:w-64 shrink-0 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white border border-cyan-900/10 rounded-2xl p-6 sticky top-24 space-y-8">
            
            {/* دسته‌بندی */}
            <div>
              <h3 className="text-[14px] font-black text-black mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-cyan-900" /> دسته‌بندی
              </h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleFilterChange('category', cat)}
                    className={`block w-full text-right px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                      activeCategory === cat 
                        ? 'bg-cyan-900 text-white' 
                        : 'text-cyan-900/70 hover:bg-cyan-900/5 hover:text-cyan-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-cyan-900/10" />

            {/* وضعیت کتاب */}
            <div>
              <h3 className="text-[14px] font-black text-black mb-4 flex items-center gap-2">
                <Search className="w-4 h-4 text-cyan-900" /> وضعیت کتاب
              </h3>
              <div className="space-y-2">
                {conditions.map((cond) => (
                  <button
                    key={cond}
                    onClick={() => handleFilterChange('condition', cond)}
                    className={`block w-full text-right px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                      activeCondition === cond 
                        ? 'bg-cyan-900 text-white' 
                        : 'text-cyan-900/70 hover:bg-cyan-900/5 hover:text-cyan-900'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            {/* پاک کردن فیلترها */}
            {(activeCategory !== 'همه' || activeCondition !== 'همه' || searchQuery) && (
              <button
                onClick={() => setSearchParams({})}
                className="w-full py-2.5 text-[12px] font-bold text-red-500 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
              >
                حذف همه فیلترها
              </button>
            )}
          </div>
        </aside>

        {/* گرید کتاب‌ها */}
        <div className="flex-1">
          
          {/* حالت لودینگ (اسکلتون) */}
          {isLoading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-white border border-cyan-900/10 rounded-2xl overflow-hidden">
                  <div className="aspect-[3/4] bg-cyan-900/10 w-full" />
                  <div className="p-4">
                    <div className="h-4 bg-cyan-900/10 rounded w-3/4 mb-2" />
                    <div className="h-3 bg-cyan-900/10 rounded w-1/2 mb-4" />
                    <div className="h-8 bg-cyan-900/10 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* حالت خطا */}
          {isError && (
            <div className="bg-red-50 border border-red-100 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <AlertCircle className="w-12 h-12 text-red-400 mb-4" />
              <h3 className="text-[18px] font-black text-red-800 mb-2">خطا در ارتباط با سرور</h3>
              <p className="text-[13px] text-red-600/80 max-w-sm mx-auto mb-6">
                متاسفانه نتوانستیم کتاب‌ها را دریافت کنیم. لطفاً مطمئن شوید که سرور بک‌اند (npm run server) روشن است.
              </p>
            </div>
          )}

          {/* نمایش کتاب‌ها */}
          {!isLoading && !isError && filteredBooks.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}

          {/* حالت خالی (Empty State) */}
          {!isLoading && !isError && filteredBooks.length === 0 && (
            <div className="bg-white border border-dashed border-cyan-900/30 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-20 h-20 bg-cyan-900/5 rounded-full flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-cyan-900/40" />
              </div>
              <h3 className="text-[18px] font-black text-black mb-2">
                {books.length === 0 ? 'هنوز کتابی ثبت نشده است!' : 'هیچ کتابی با این فیلترها پیدا نشد!'}
              </h3>
              <p className="text-[13px] text-cyan-900/60 max-w-sm mx-auto mb-6">
                {books.length === 0 
                  ? 'اولین نفری باشید که کتابی برای تبادل ثبت می‌کند.' 
                  : 'می‌توانید فیلترها را تغییر دهید یا جستجوی خود را پاک کنید.'}
              </p>
              
              {books.length === 0 ? (
                <a href="/add-book" className="bg-cyan-900 text-white px-6 py-2.5 rounded-xl text-[13px] font-bold hover:bg-black transition-colors">
                  ثبت اولین کتاب
                </a>
              ) : (
                <button
                  onClick={() => setSearchParams({})}
                  className="bg-cyan-900 text-white px-6 py-2.5 rounded-xl text-[13px] font-bold hover:bg-black transition-colors"
                >
                  مشاهده همه کتاب‌ها
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}