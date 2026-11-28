import { Link } from 'react-router-dom';
import { BookOpen, Home, Search,  } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* الگوی گرید پس‌زمینه */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="w-full max-w-lg text-center relative z-10">
        
        {/* عدد ۴۰۴ بزرگ در پس‌زمینه */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[180px] md:text-[250px] font-black text-cyan-900/[0.04] leading-none select-none pointer-events-none z-0">
          404
        </div>

        {/* محتوای اصلی */}
        <div className="relative z-10">
          {/* آیکون کتاب با انیمیشن شناور */}
          <div className="w-24 h-24 bg-cyan-900 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-[8px_8px_0_0_rgba(0,0,0,0.1)] animate-float">
            <BookOpen className="w-12 h-12" strokeWidth={1.5} />
          </div>
          
          <h1 className="text-[28px] md:text-[36px] font-black text-black mb-4 leading-tight">
            این صفحه توی قفسه پیدا نشد!
          </h1>
          
          <p className="text-[14px] md:text-[15px] text-cyan-900/70 max-w-sm mx-auto mb-10 leading-relaxed">
            به نظر می‌رسد آدرسی که وارد کرده‌اید وجود ندارد یا کتاب (صفحه) مورد نظر شما جابه‌جا شده است.
          </p>

          {/* دکمه‌های بازگشت */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cyan-900 text-white px-8 py-4 rounded-xl text-[14px] font-bold hover:bg-black transition-all group"
            >
              <Home className="w-4 h-4" />
              بازگشت به خانه
            </Link>
            
            <Link
              to="/books"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-black text-black px-8 py-3.5 rounded-xl text-[14px] font-bold hover:bg-cyan-900 hover:text-white hover:border-cyan-900 transition-all"
            >
              <Search className="w-4 h-4" />
              جستجو در کتاب‌ها
            </Link>
          </div>

          {/* لینک تماس با پشتیبانی */}
          <p className="text-[13px] text-cyan-900/60 mt-12">
            فکر می‌کنید این یک خطای سیستمی است؟{' '}
            <button className="font-bold text-cyan-900 hover:underline transition-colors">
              به ما اطلاع دهید
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}