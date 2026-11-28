import { Link } from 'react-router-dom';
import { MapPin, Heart, ArrowLeftRight, BookOpen } from 'lucide-react';
import { useState } from 'react';

// ۱. تعریف تایپ به صورت محلی و مستقل
// این کار باعث می‌شود کارت کتاب به هیچ فایل دیگری وابسته نباشد
export interface BookCardType {
  id: string;
  title: string;
  author: string;
  cover?: string;
  condition?: string;
  city?: string;
  category?: string;
  owner?: string;
}

export default function BookCard({ book }: { book: BookCardType }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group relative bg-white border border-cyan-900/10 rounded-2xl overflow-hidden hover:border-cyan-900 hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300 flex flex-col">
      {/* عکس کتاب */}
      <Link to={`/books/${book.id}`} className="relative aspect-3/4 overflow-hidden bg-cyan-900/5 block">
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-cyan-900/20" />
          </div>
        )}

        {/* بج وضعیت کتاب (فقط اگر وجود داشته باشد) */}
        {book.condition && (
          <div className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold text-cyan-900 shadow-sm">
            {book.condition}
          </div>
        )}

        {/* دکمه لایک */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsLiked(!isLiked);
          }}
          className="absolute top-3 left-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm z-10"
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-cyan-900'}`} />
        </button>
      </Link>

      {/* اطلاعات کتاب */}
      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/books/${book.id}`} className="block mb-1">
          <h3 className="font-bold text-[15px] text-black truncate group-hover:text-cyan-900 transition-colors">
            {book.title}
          </h3>
        </Link>
        <p className="text-[12px] text-cyan-900/60 truncate mb-3">
          {book.author}
        </p>

        <div className="mt-auto">
          {/* شهر (فقط اگر وجود داشته باشد) */}
          {book.city && (
            <div className="flex items-center gap-1.5 text-[11px] text-cyan-900/70 mb-3">
              <MapPin className="w-3.5 h-3.5" />
              {book.city}
            </div>
          )}

          {/* دکمه تبادل */}
          <Link
            to={`/books/${book.id}`}
            className="w-full flex items-center justify-center gap-2 bg-cyan-900/5 text-cyan-900 py-2.5 rounded-xl text-[12px] font-bold hover:bg-cyan-900 hover:text-white transition-colors"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            درخواست تبادل
          </Link>
        </div>
      </div>
    </div>
  );
}