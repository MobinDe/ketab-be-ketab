import {  Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, MapPin, Star, Repeat, MessageCircle, Share2, Heart, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

// دیتای فیک برای نمایش (بعداً با دیتای واقعی از API جایگزین می‌شود)
const mockBook = {
  id: '1',
  title: 'ملت عشق',
  author: 'الیف شافاک',
  category: 'رمان',
  condition: 'در حد نو',
  description: 'ملت عشق، رمانی از الیف شافاک است که داستان آن در دو زمان حال و گذشته می‌گذرد. داستان حول محور شمس تبریزی و مولانا می‌چرخد و به بررسی مفاهیم عشق، عرفان و زندگی می‌پردازد. این کتاب یکی از پرفروش‌ترین رمان‌های ترکیه و جهان است.',
  cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop', // عکس نمونه
  owner: {
    name: 'سارا احمدی',
    city: 'تهران',
    rating: 4.9,
    exchanges: 14,
    avatar: 'س'
  }
};

export default function BookDetailsPage() {
  
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);

  // در حالت واقعی، با id کتاب را از سرور فچ می‌کنیم
  // const { data: book, isLoading } = useBook(id);

  const book = mockBook; // استفاده از دیتای فیک

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      {/* دکمه بازگشت */}
      <button 
        onClick={() => navigate(-1)} 
        className="inline-flex items-center gap-2 text-[13px] font-bold text-cyan-900 hover:text-black mb-8 transition-colors"
      >
        <ArrowRight className="w-4 h-4" />
        بازگشت به لیست کتاب‌ها
      </button>

      <div className="grid md:grid-cols-[400px_1fr] gap-8 md:gap-12 items-start">
        
        {/* ستون عکس کتاب */}
        <div className="space-y-6">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-black shadow-[8px_8px_0_0_rgba(0,0,0,0.08)] group">
            <img 
              src={book.cover} 
              alt={book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-cyan-900'}`} />
            </button>
          </div>

          {/* کارت صاحب کتاب */}
          <div className="bg-white border border-cyan-900/10 rounded-2xl p-5">
            <h3 className="text-[12px] font-bold text-cyan-900/60 mb-3">صاحب این کتاب</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-cyan-900 text-white flex items-center justify-center font-black text-lg shrink-0">
                {book.owner.avatar}
              </div>
              <div>
                <p className="font-bold text-[14px] text-black">{book.owner.name}</p>
                <div className="flex items-center gap-2 text-[12px] text-cyan-900/70 mt-1">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {book.owner.city}</span>
                  <span className="w-1 h-1 rounded-full bg-cyan-900/30" />
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-cyan-900" /> {book.owner.rating}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[12px] text-cyan-900/60 pt-4 border-t border-cyan-900/10">
              <span>تبادل‌های موفق:</span>
              <span className="font-bold text-black">{book.owner.exchanges} بار</span>
            </div>
          </div>
        </div>

        {/* ستون اطلاعات کتاب */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-cyan-900/5 text-cyan-900 text-[11px] font-black rounded-full">
                {book.category}
              </span>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-[11px] font-black rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> {book.condition}
              </span>
            </div>
            
            <h1 className="text-[32px] md:text-[48px] font-black text-black leading-tight mb-2">
              {book.title}
            </h1>
            <p className="text-[16px] text-cyan-900/80 font-medium">
              نوشته {book.author}
            </p>
          </div>

          <div className="border-t border-b border-cyan-900/10 py-6">
            <h3 className="text-[14px] font-bold text-black mb-3">درباره این کتاب</h3>
            <p className="text-[14px] text-cyan-900/70 leading-loose">
              {book.description}
            </p>
          </div>

          {/* دکمه‌های اکشن */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              to={`/chat/${book.owner.name}`} // لینک به چت با صاحب کتاب
              className="w-full sm:flex-1 flex items-center justify-center gap-2 bg-black text-white py-4 rounded-xl text-[14px] font-bold hover:bg-cyan-900 transition-colors"
            >
              <Repeat className="w-5 h-5" />
              درخواست تبادل
            </Link>
            <Link
              to={`/chat/${book.owner.name}`}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 bg-white border-2 border-black text-black py-3.5 rounded-xl text-[14px] font-bold hover:bg-black hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              گفتگو با صاحب کتاب
            </Link>
            <button className="w-full sm:w-auto p-4 rounded-xl border border-cyan-900/20 text-cyan-900 hover:bg-cyan-900/5 transition-colors flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-cyan-900/5 border border-cyan-900/10 rounded-2xl p-4 flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-cyan-900 shrink-0 mt-0.5" />
            <p className="text-[12px] text-cyan-900/70 leading-relaxed">
              با کلیک روی «درخواست تبادل»، یک پیام برای صاحب کتاب ارسال می‌شود. شما می‌توانید در صفحه گفتگو، کتاب پیشنهادی خود را برای تبادل با او هماهنگ کنید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}