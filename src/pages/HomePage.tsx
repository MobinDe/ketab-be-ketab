import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Quote,
  Users,
  Repeat,
  ShieldCheck,
  AlertCircle,
  Star,
  Check,
  Plus,
  Send,
  TrendingUp,
} from 'lucide-react';
import BookCard from '../components/BookCard';
import { useFeaturedBooks } from '../features/books/hooks/useFeaturedBooks';

// ==================== داده‌های استاتیک ====================

const stats = [
  { icon: BookOpen, value: '۲,۴۵۰', label: 'کتاب ثبت شده' },
  { icon: Users, value: '۸۵۰', label: 'کاربر فعال' },
  { icon: Repeat, value: '۱,۲۰۰', label: 'تبادل موفق' },
  { icon: TrendingUp, value: '۹۸٪', label: 'رضایت کاربران' },
];

const steps = [
  {
    num: '۰۱',
    icon: Plus,
    title: 'کتاب‌تان را ثبت کنید',
    desc: 'عکس، عنوان و نویسنده. همین. بقیه‌اش با ما.',
  },
  {
    num: '۰۲',
    icon: Send,
    title: 'پیشنهاد بگیرید',
    desc: 'کتاب‌های دیگران را ببینید و درخواست تبادل بفرستید.',
  },
  {
    num: '۰۳',
    icon: Repeat,
    title: 'تبادل کنید',
    desc: 'هماهنگ کنید، ملاقات کنید، کتاب جدیدتان را بگیرید.',
  },
];

const testimonials = [
  {
    quote:
      'بعد از سه سال، بالاخره کتاب‌های بلااستفاده‌ام از قفسه بیرون آمدند و جای‌شان کتاب‌های تازه نشست.',
    name: 'سارا',
    city: 'تهران',
    books: '۱۴',
  },
  {
    quote:
      'دوازده کتاب جدید خواندم و یک ریال هم خرج نکردم. انگار کتابخانه‌ام خودش را نو کرد.',
    name: 'علی',
    city: 'اصفهان',
    books: '۱۲',
  },
  {
    quote:
      'حس خوبی دارد وقتی می‌دانی کتابی که دوستش داشتی، حالا حال یک نفر دیگر را خوب می‌کند.',
    name: 'مریم',
    city: 'شیراز',
    books: '۲۳',
  },
];

const rotatingPhrases = [
  'کتاب رویایی یک نفر دیگر است',
  'آرزوی دیرینه یک نفر دیگر است',
  'داستان تازه یک نفر دیگر است',
  'جهان گمشده یک نفر دیگر است',
];

// ==================== کامپوننت اصلی ====================

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);

  const { data: featuredBooks = [], isLoading, isError } = useFeaturedBooks();

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pb-20">
      {/* ==================== استایل انیمیشن‌ها ==================== */}
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
        .animate-fade-slide { animation: fadeSlideUp 0.6s ease-out; }
        .animate-marquee { animation: marquee 60s linear infinite; }
        .animate-marquee:hover { animation-play-state: paused; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
      `}</style>

      {/* ==================== ۱. هیرو ==================== */}
      <section className="relative pt-8 md:pt-16 pb-16 md:pb-24 overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 border border-cyan-900 rounded-full px-4 py-1.5 mb-8 bg-white/50 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span className="text-[12px] font-medium text-cyan-900 tracking-wide">
              بزرگ‌ترین شبکه تبادل کتاب در ایران
            </span>
          </div>

          <h1 className="text-[40px] md:text-[64px] lg:text-[76px] font-black text-black leading-[1.1] tracking-tight mb-6">
            کتاب نخوانده‌ات،
            <br />
            <span className="relative inline-block mt-2">
              <span
                key={phraseIndex}
                className="animate-fade-slide inline-block text-cyan-900"
              >
                {rotatingPhrases[phraseIndex]}
              </span>
              <span className="absolute -bottom-1 right-0 left-0 h-0.75 bg-cyan-900 rounded-full" />
            </span>
            <span className="text-black">.</span>
          </h1>

          <p className="text-[15px] md:text-[17px] text-cyan-900 leading-relaxed max-w-2xl mx-auto mb-10">
            در <span className="font-bold text-black">کتاب‌به‌کتاب</span>، کتاب‌های
            خوانده‌شده را با کتاب‌های تازه تبادل کنید. بدون هزینه، بدون واسطه، فقط با عشق
            به کلمات.
          </p>

          <div className="max-w-xl mx-auto">
            <div className="flex bg-white border-2 border-black rounded-full p-1.5 shadow-[6px_6px_0_0_rgba(0,0,0,0.08)]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="عنوان کتاب یا نام نویسنده..."
                className="flex-1 bg-transparent px-5 text-sm text-black placeholder-cyan-900/60 outline-none"
              />
              <Link
                to={`/books${searchQuery ? `?q=${searchQuery}` : ''}`}
                className="flex items-center gap-2 bg-black text-white px-6 md:px-8 py-3 rounded-full text-[13px] font-bold hover:bg-cyan-900 transition-colors shrink-0"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">جستجو</span>
              </Link>
            </div>

            <div className="flex items-center justify-center flex-wrap gap-2 mt-5 text-[12px]">
              <span className="text-cyan-900/60">پرجستجوترین‌ها:</span>
              {['ملت عشق', 'کیمیاگر', 'بوف کور'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="text-cyan-900 underline decoration-cyan-900/30 underline-offset-4 hover:decoration-cyan-900 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mt-12">
            <div className="flex -space-x-2">
              {['س', 'ع', 'م', 'ر', 'ن'].map((letter, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-black text-white text-[11px] font-black flex items-center justify-center ring-2 ring-white"
                  style={{ zIndex: 5 - i }}
                >
                  {letter}
                </div>
              ))}
            </div>
            <p className="text-[12px] text-cyan-900">
              به <span className="font-bold text-black">۸۵۰+</span> کتاب‌دوست بپیوندید
            </p>
          </div>
        </div>
      </section>

      {/* ==================== ۲. مارکی جلد کتاب‌ها ==================== */}
      <section className="relative border-y border-cyan-900/20 bg-white py-8 overflow-hidden">
        <div className="flex items-center">
          <div className="absolute right-0 top-0 bottom-0 z-20 bg-white pl-4 pr-6 flex items-center border-l border-cyan-900/20">
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-[0.25em] text-cyan-900 whitespace-nowrap">
                تازه رسیده‌ها
              </span>
              <span className="text-[9px] text-cyan-900/60 mt-0.5">جدیدترین کتاب‌ها</span>
            </div>
          </div>

          <div className="flex animate-marquee pr-40">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2 mx-3 shrink-0">
                  <div className="w-20 h-28 rounded-lg bg-cyan-900/10 animate-pulse" />
                  <div className="w-16 h-3 bg-cyan-900/10 rounded animate-pulse" />
                </div>
              ))
            ) : isError || featuredBooks.length === 0 ? (
              <div className="flex items-center gap-4 mx-4">
                <span className="text-[13px] text-cyan-900/60">
                  در حال حاضر کتاب تازه‌ای برای نمایش وجود ندارد
                </span>
              </div>
            ) : (
              [...featuredBooks, ...featuredBooks].map((book, i) => (
                <Link
                  key={`${book.id}-${i}`}
                  to={`/books/${book.id}`}
                  className="flex flex-col items-center gap-2 mx-3 shrink-0 group"
                >
                  <div className="w-20 h-28 rounded-lg overflow-hidden bg-cyan-900/5 border border-cyan-900/20 group-hover:border-cyan-900 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-cyan-900/20">
                    {book.cover ? (
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-cyan-900/5">
                        <BookOpen className="w-6 h-6 text-cyan-900/40" strokeWidth={1} />
                      </div>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-cyan-900 group-hover:text-black transition-colors truncate w-20 text-center">
                    {book.title}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ==================== ۳. آمار (بازطراحی شده) ==================== */}
      <section className="max-w-6xl mx-auto px-4 mt-20 md:mt-28">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="group relative bg-white border border-cyan-900/10 rounded-2xl p-5 md:p-6 hover:border-cyan-900 hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300 overflow-hidden"
            >
              {/* خط تزئینی پایین کارت */}
              <div className="absolute bottom-0 right-0 left-0 h-1 bg-cyan-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />

              {/* آیکون + علامت + */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-900/5 group-hover:bg-cyan-900 flex items-center justify-center transition-colors duration-300">
                  <Icon className="w-5 h-5 text-cyan-900 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-[10px] font-black text-cyan-900/30 tracking-widest">
                  +DATA
                </span>
              </div>

              {/* عدد و برچسب */}
              <p className="text-[28px] md:text-[36px] font-black text-black leading-none mb-2">
                {value}
              </p>
              <p className="text-[10px] md:text-[11px] text-cyan-900/70 tracking-[0.15em] uppercase font-medium">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== ۴. کتاب‌های ویژه ==================== */}
      <section className="max-w-6xl mx-auto px-4 mt-24 md:mt-32">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-cyan-900/60 font-bold uppercase mb-3">
              قفسه داغ
            </p>
            <h2 className="text-[28px] md:text-[40px] font-black text-black leading-tight">
              منتخب این هفته
            </h2>
          </div>
          <Link
            to="/books"
            className="group flex items-center gap-2 text-[13px] font-bold text-cyan-900 hover:text-black hover:gap-3 transition-all"
          >
            مشاهده همه
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {isError && (
          <div className="border border-cyan-900/20 bg-cyan-900/5 rounded-2xl p-10 text-center">
            <AlertCircle className="w-8 h-8 mx-auto mb-3 text-cyan-900/60" />
            <p className="text-[14px] font-bold text-black mb-2">
              متاسفانه کتاب‌ها بارگذاری نشدند
            </p>
            <p className="text-[12px] text-cyan-900/60 mb-4">
              لطفاً مطمئن شوید سرور دیتابیس (npm run server) اجرا شده است
            </p>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-cyan-900/10 rounded-xl mb-3" />
                <div className="h-4 bg-cyan-900/10 rounded w-3/4 mb-2" />
                <div className="h-3 bg-cyan-900/10 rounded w-1/2 mb-2" />
                <div className="h-3 bg-cyan-900/10 rounded w-1/3" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && !isError && featuredBooks.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        {!isLoading && !isError && featuredBooks.length === 0 && (
          <div className="border border-dashed border-cyan-900/30 rounded-2xl p-10 text-center">
            <BookOpen className="w-8 h-8 mx-auto mb-3 text-cyan-900/40" />
            <p className="text-[14px] font-bold text-black mb-1">هنوز کتابی ثبت نشده</p>
            <p className="text-[12px] text-cyan-900/60">
              اولین نفری باش که کتابش را به اشتراک می‌گذارد
            </p>
          </div>
        )}
      </section>

      {/* ==================== ۵. چطور کار می‌کند؟ (بازطراحی شده) ==================== */}
      <section className="max-w-6xl mx-auto px-4 mt-24 md:mt-32">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-cyan-900/60 font-bold uppercase mb-3">
              مسیر تبادل
            </p>
            <h2 className="text-[28px] md:text-[40px] font-black text-black leading-tight">
              از قفسه تا دست یک نفر دیگر،
              <br />
              <span className="text-cyan-900">در سه قدم ساده</span>
            </h2>
          </div>
          <Link
            to="/how-it-works"
            className="group flex items-center gap-2 text-[13px] font-bold text-cyan-900 hover:text-black hover:gap-3 transition-all"
          >
            راهنمای کامل
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6 relative">
          {steps.map(({ num, icon: Icon, title, desc }, index) => (
            <div key={num} className="relative">
              {/* فلش بین کارت‌ها */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -left-4 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-cyan-900/20 items-center justify-center">
                  <ArrowLeft className="w-4 h-4 text-cyan-900" />
                </div>
              )}

              <div className="group relative bg-white border border-cyan-900/10 rounded-2xl p-6 md:p-8 hover:border-cyan-900 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300 h-full overflow-hidden">
                {/* عدد بزرگ پشت‌زمینه */}
                <div className="absolute -top-4 -right-2 text-[100px] md:text-[120px] font-black text-cyan-900/[0.04] group-hover:text-cyan-900/[0.08] leading-none select-none transition-colors">
                  {num}
                </div>

                {/* آیکون */}
                <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-cyan-900 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>

                {/* عنوان و توضیح */}
                <div className="relative">
                  <span className="text-[10px] font-black tracking-[0.2em] text-cyan-900/50 mb-1 block">
                    مرحله {num}
                  </span>
                  <h3 className="text-[18px] md:text-[20px] font-black text-black mb-2">
                    {title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] text-cyan-900/70 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== ۶. نظرات کاربران (بازطراحی شده) ==================== */}
      <section className="max-w-6xl mx-auto px-4 mt-24 md:mt-32">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-cyan-900/60 font-bold uppercase mb-3">
              از زبان خودشان
            </p>
            <h2 className="text-[28px] md:text-[40px] font-black text-black leading-tight">
              آدم‌هایی که
              <br />
              <span className="text-cyan-900">با ما کتاب عوض کردند</span>
            </h2>
          </div>

          {/* آمار خلاصه */}
          <div className="flex items-center gap-4 bg-white border border-cyan-900/10 rounded-full px-5 py-2.5">
            <div className="flex -space-x-2">
              {['س', 'ع', 'م', 'ر'].map((letter, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full bg-cyan-900 text-white text-[10px] font-black flex items-center justify-center ring-2 ring-white"
                  style={{ zIndex: 4 - i }}
                >
                  {letter}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-cyan-900">
              <Star className="w-3.5 h-3.5 fill-cyan-900" />
              <span className="font-bold text-black">۴.۹</span>
              <span className="text-cyan-900/60">از ۸۵۰+ نظر</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative bg-white border border-cyan-900/10 rounded-3xl p-7 md:p-8 hover:border-cyan-900 hover:shadow-2xl hover:shadow-cyan-900/10 transition-all duration-300 overflow-hidden"
            >
              {/* علامت نقل قول بزرگ تزئینی */}
              <div className="absolute -top-6 -left-2 text-[140px] md:text-[180px] font-serif text-cyan-900/[0.06] leading-none select-none pointer-events-none">
                "
              </div>

              {/* ستاره‌ها */}
              <div className="relative flex items-center gap-0.5 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-cyan-900 text-cyan-900" />
                ))}
                <span className="text-[10px] text-cyan-900/50 ml-2 font-medium">۵.۰</span>
              </div>

              {/* متن نظر */}
              <p className="relative text-[13px] md:text-[14px] leading-loose text-cyan-900/80 mb-6">
                «{t.quote}»
              </p>

              {/* پروفایل کاربر */}
              <div className="relative flex items-center gap-3 pt-5 border-t border-cyan-900/10">
                <div className="relative shrink-0">
                  <div className="w-11 h-11 rounded-full bg-cyan-900 text-white flex items-center justify-center font-black text-base">
                    {t.name[0]}
                  </div>
                  {/* بج تایید */}
                  <div className="absolute -bottom-0.5 -left-0.5 w-4 h-4 bg-white border-2 border-white rounded-full flex items-center justify-center shadow-sm">
                    <div className="w-full h-full bg-cyan-900 rounded-full flex items-center justify-center">
                      <Check className="w-2 h-2 text-white" strokeWidth={3} />
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-bold text-[13px] text-black truncate">{t.name}</p>
                    <span className="text-[9px] px-1.5 py-0.5 bg-cyan-900/10 text-cyan-900 rounded-full font-black whitespace-nowrap">
                      ✓ تایید شده
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-cyan-900/60">
                    <span>{t.city}</span>
                    <span className="w-1 h-1 rounded-full bg-cyan-900/30" />
                    <span>{t.books} تبادل</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== ۷. CTA پایانی (بازطراحی شده) ==================== */}
            {/* ==================== ۷. CTA پایانی (بازطراحی شده) ==================== */}
      <section className="max-w-6xl mx-auto px-4 mt-24 md:mt-32">
        <div className="relative overflow-hidden bg-cyan-950 text-white rounded-3xl">
          {/* الگوی گرید */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />

          {/* دایره‌های تزئینی blur */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow" />

          {/* آیکون‌های شناور تزئینی */}
          <div className="hidden md:block absolute top-12 right-12 text-white animate-float">
            <BookOpen className="w-20 h-20" strokeWidth={1} />
          </div>
          <div
            className="hidden md:block absolute bottom-12 left-12 text-white animate-float"
            style={{ animationDelay: '2s' }}
          >
            <Quote className="w-16 h-16" strokeWidth={1} />
          </div>

          <div className="relative grid md:grid-cols-[1.3fr_1fr] gap-8 md:gap-12 items-center p-8 md:p-16">
            {/* ستون راست: متن */}
            <div>
              <p className="text-[11px] tracking-[0.35em] text-white font-bold uppercase mb-4">
                آخرین قدم
              </p>
              <h2 className="text-[28px] md:text-[44px] font-black leading-[1.15] mb-5 tracking-tight text-white">
                امروز اولین کتابت را
                <br />
                <span className="text-white">به یک نفر دیگر بسپار.</span>
              </h2>
              <p className="text-[14px] text-white max-w-md mb-8 leading-relaxed">
                عضویت رایگان است، فقط ۳۰ ثانیه وقت می‌برد. و بعد... یک قفسه پر از
                داستان‌های تازه.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
                <Link
                  to="/register"
                  className="group flex items-center justify-center gap-2 bg-white text-cyan-900 px-7 py-3.5 rounded-full text-[13px] font-black hover:bg-white/90 transition-all w-full sm:w-auto"
                >
                  شروع کن، رایگان است
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/books"
                  className="flex items-center justify-center gap-2 border-2 border-white text-white px-7 py-3.5 rounded-full text-[13px] font-bold hover:bg-white/20 transition-colors w-full sm:w-auto"
                >
                  <BookOpen className="w-4 h-4" />
                  اول کتاب‌ها را ببین
                </Link>
              </div>

              <div className="flex items-center gap-5 text-[12px] text-white font-medium flex-wrap">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> بدون هزینه پنهان
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> ۸۵۰+ کاربر فعال
                </span>
                <span className="flex items-center gap-1.5">
                  <Repeat className="w-4 h-4" /> ۱,۲۰۰+ تبادل موفق
                </span>
              </div>
            </div>

            {/* ستون چپ: تصویر تزئینی (فقط دسکتاپ) */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative">
                {/* حلقه‌های تودرتو */}
                <div className="w-64 h-64 rounded-full border-2 border-white/20 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full border-2 border-white/30 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-white" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* نقطه‌های تزئینی دور حلقه */}
                <div className="absolute top-2 right-1/4 w-3 h-3 bg-white/50 rounded-full" />
                <div className="absolute bottom-4 left-1/3 w-2 h-2 bg-white/40 rounded-full" />
                <div className="absolute top-1/3 left-0 w-2.5 h-2.5 bg-white/30 rounded-full" />
                <div className="absolute top-1/2 right-0 w-2 h-2 bg-white/40 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}