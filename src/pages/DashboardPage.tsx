import { Link } from 'react-router-dom';
import { Plus, BookOpen, Repeat, MessageCircle, Settings, ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

// دیتای فیک برای نمایش کتاب‌های کاربر (عکس‌ها به مسیرهای لوکال تغییر کردند)
const myBooks = [
  { id: 3, title: 'کیمیاگر', author: 'پائولو کوئلیو', cover: '/images/books/3.jpg', status: 'فعال' },
  { id: 4, title: 'بوف کور', author: 'صادق هدایت', cover: '/images/books/4.jpg', status: 'در حال تبادل' },
  { id: 11, title: '1984', author: 'جورج اورول', cover: '/images/books/11.jpg', status: 'فعال' },
];

export default function DashboardPage() {
  // استیت برای مدیریت عکس‌های لود نشده
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const handleImageError = (id: number) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      {/* هدر پنل */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-[32px] md:text-[40px] font-black text-black leading-tight">
            سلام، سارا! 👋
          </h1>
          <p className="text-[14px] text-cyan-900/60 mt-2">
            به پنل کاربری خودت خوش آمدی. امروز چه کتابی رو تبادل می‌کنی؟
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/add-book"
            className="flex items-center gap-2 bg-cyan-900 text-white px-6 py-3 rounded-xl text-[13px] font-bold hover:bg-black transition-colors"
          >
            <Plus className="w-4 h-4" />
            ثبت کتاب جدید
          </Link>
          <button className="p-3 bg-white border border-cyan-900/20 text-cyan-900 rounded-xl hover:bg-cyan-900/5 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* آمار کاربر */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { icon: BookOpen, label: 'کتاب‌های من', value: '۳', color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: Repeat, label: 'تبادل‌های موفق', value: '۱۴', color: 'text-green-600', bg: 'bg-green-50' },
          { icon: MessageCircle, label: 'پیام‌های جدید', value: '۲', color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-cyan-900/10 rounded-2xl p-5 hover:border-cyan-900 transition-colors group">
            <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-[24px] font-black text-black leading-none mb-1">{stat.value}</p>
            <p className="text-[12px] text-cyan-900/60 font-medium">{stat.label}</p>
          </div>
        ))}
        
        {/* کارت میانبر به تبادل‌ها */}
        <Link to="/exchanges" className="bg-cyan-900 text-white rounded-2xl p-5 hover:bg-black transition-colors flex flex-col justify-between group">
          <div className="flex justify-between items-start">
            <p className="text-[13px] font-bold text-white/80">درخواست‌های تبادل</p>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </div>
          <p className="text-[14px] font-bold mt-4">مشاهده همه</p>
        </Link>
      </div>

      {/* بخش کتاب‌های من */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-black text-black">قفسه کتاب‌های من</h2>
          <Link to="/books" className="text-[13px] font-bold text-cyan-900 hover:text-black transition-colors">
            مشاهده همه
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {myBooks.map((book) => (
            <div key={book.id} className="group relative bg-white border border-cyan-900/10 rounded-2xl overflow-hidden hover:border-cyan-900 hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300">
              <div className="aspect-[3/4] relative overflow-hidden bg-cyan-900/5 flex items-center justify-center">
                
                {/* نمایش عکس یا آیکون جایگزین در صورت خطا */}
                {!imageErrors[book.id] ? (
                  <img 
                    src={book.cover} 
                    alt={book.title} 
                    onError={() => handleImageError(book.id)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-cyan-900/20">
                    <BookOpen className="w-12 h-12 mb-2" />
                    <span className="text-[10px] font-bold">بدون عکس</span>
                  </div>
                )}

                {/* بج وضعیت */}
                <div className="absolute top-2 left-2 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-bold text-cyan-900 shadow-sm z-10">
                  {book.status}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-[14px] text-black truncate mb-1">{book.title}</h3>
                <p className="text-[12px] text-cyan-900/60 truncate mb-4">{book.author}</p>
                
                {/* دکمه‌های اکشن روی کارت */}
                <div className="flex items-center gap-2 pt-3 border-t border-cyan-900/10">
                  <Link to={`/books/${book.id}`} className="flex-1 text-center py-2 bg-cyan-900/5 text-cyan-900 rounded-lg text-[12px] font-bold hover:bg-cyan-900 hover:text-white transition-colors">
                    جزئیات
                  </Link>
                  <button className="p-2 text-cyan-900/60 hover:text-blue-600 transition-colors" title="ویرایش">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-cyan-900/60 hover:text-red-600 transition-colors" title="حذف">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}