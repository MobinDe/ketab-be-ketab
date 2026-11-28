import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu, X, Search, Bell, Repeat, ChevronDown, Sparkles,
  Plus, MessageSquare, LayoutDashboard, BookOpen, User, LogOut,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth'; 

export default function Header() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth(); 
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const userMenuRef = useRef<HTMLDivElement>(null);

  // دیتای موقت برای نشانگرهای منو
  const notificationCount = 3;
  const messageCount = 2;
  const exchangeCount = 1;

  // بستن منوی کاربر با کلیک بیرون از آن
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/books?q=${searchQuery}`);
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
      setSearchQuery('');
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[13px] font-medium tracking-wide transition-all duration-300
    ${isActive ? 'text-black' : 'text-neutral-500 hover:text-black'}
    after:content-[''] after:absolute after:bottom-0 after:right-0 after:h-[2px]
    after:bg-black after:transition-all after:duration-500 after:rounded-full
    ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-1/2'}`;

  return (
    <header className="sticky top-0 z-50" dir="rtl">
      {/* پس‌زمینه شیشه‌ای هدر */}
      <div className="absolute inset-0 bg-white/85 backdrop-blur-xl border-b border-neutral-200/80" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-6">
          
          {/* ==================== لوگو ==================== */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-10 h-10 rounded-xl bg-black flex items-center justify-center overflow-hidden shadow-sm">
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white/20 rounded-full blur-md" />
              <span className="relative text-white font-black text-lg">ک</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[17px] font-black tracking-tight text-black leading-none">
                کتاب به کتاب
              </span>
              <span className="text-[9px] tracking-[0.35em] text-neutral-400 mt-1 font-medium">
                BOOK EXCHANGE
              </span>
            </div>
          </Link>

          {/* ==================== منو و جستجو (دسکتاپ) ==================== */}
          <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            <nav className="flex items-center gap-7">
              <NavLink to="/" className={navLinkClass}>خانه</NavLink>
              <NavLink to="/books" className={navLinkClass}>کتاب‌ها</NavLink>

              {/* منوی کشویی دسته‌بندی */}
              <div className="relative group">
                <button className="flex items-center gap-1 py-2 text-[13px] font-medium text-neutral-500 hover:text-black transition-colors">
                  دسته‌بندی
                  <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full right-0 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="bg-white border border-neutral-200 rounded-2xl shadow-xl shadow-neutral-200/50 p-2 w-48">
                    {['رمان', 'شعر', 'تاریخ', 'فلسفه', 'کودک', 'علمی'].map((cat) => (
                      <Link
                        key={cat}
                        to={`/books?category=${cat}`}
                        className="block px-4 py-2.5 text-[13px] text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {isAuthenticated ? (
                <>
                  <NavLink to="/exchanges" className={navLinkClass}>
                    <span className="relative flex items-center gap-1.5">
                      تبادلات
                      {exchangeCount > 0 && <span className="w-1.5 h-1.5 bg-black rounded-full" />}
                    </span>
                  </NavLink>
                  <NavLink to="/messages" className={navLinkClass}>
                    <span className="relative flex items-center gap-1.5">
                      پیام‌ها
                      {messageCount > 0 && <span className="w-1.5 h-1.5 bg-black rounded-full" />}
                    </span>
                  </NavLink>
                </>
              ) : (
                <NavLink to="/how-it-works" className={navLinkClass}>چطور کار می‌کند؟</NavLink>
              )}
            </nav>

            {/* فرم جستجو */}
            <form onSubmit={handleSearch} className={`flex items-center bg-neutral-100/80 hover:bg-neutral-100 rounded-full transition-all duration-500 ${isSearchOpen ? 'w-64' : 'w-10'}`}>
              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="w-10 h-10 flex items-center justify-center text-neutral-500 hover:text-black shrink-0"
                aria-label="جستجو"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی کتاب..."
                className={`flex-1 bg-transparent text-[13px] text-black placeholder-neutral-400 outline-none transition-all duration-300 pr-2 ${isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              />
            </form>
          </div>

          {/* ==================== اکشن‌ها (دسکتاپ) ==================== */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {isAuthenticated ? (
              <>
                {/* اعلان‌ها */}
                <button className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-700 hover:text-black transition-all duration-300 group" title="اعلان‌ها">
                  <Bell className="w-[19px] h-[19px] group-hover:rotate-12 transition-transform duration-300" />
                  {notificationCount > 0 && (
                    <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-black text-white text-[9px] font-black rounded-full flex items-center justify-center ring-2 ring-white group-hover:ring-neutral-100 transition-all">
                      {notificationCount}
                    </span>
                  )}
                </button>

                {/* دکمه ثبت کتاب */}
                <Link
                  to="/add-book"
                  className="group relative flex items-center justify-center h-10 bg-black text-white rounded-full overflow-hidden transition-all duration-500 ease-out w-10 mb-1 hover:w-[125px] hover:shadow-lg hover:shadow-black/25"
                >
                  <Plus className="w-4 h-4 absolute transition-all duration-300 group-hover:opacity-0 group-hover:rotate-90" />
                  <span className="absolute text-[13px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 delay-150 flex items-center gap-1.5">
                    <Plus className="w-5 h-5" />
                    ثبت کتاب
                  </span>
                </Link>

                {/* منوی کاربر */}
                <div className="relative" ref={userMenuRef}>
                  <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="relative w-10 h-10 group" title={user?.name || 'کاربر'}>
                    <svg
                      className="absolute inset-0 w-10 h-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:animate-[spin_6s_linear_infinite]"
                      viewBox="0 0 40 40"
                      fill="none"
                    >
                      <circle cx="20" cy="20" r="18.5" stroke="black" strokeWidth="1.2" strokeDasharray="3 4" />
                    </svg>
                    
                    {/* دکمه آواتار با پشتیبانی از عکس پروفایل */}
                    <div className="absolute inset-[3px] rounded-full bg-black flex items-center justify-center text-white text-sm font-black group-hover:scale-95 transition-transform duration-300 overflow-hidden">
                      {user?.avatar ? (
                        <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        user?.name?.[0] || 'ک'
                      )}
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white z-10" />
                  </button>

                  {/* دراپ‌داون کاربر */}
                  {isUserMenuOpen && (
                    <div className="absolute top-full left-0 pt-3 w-56">
                      <div className="bg-white border border-neutral-200 rounded-2xl shadow-xl shadow-neutral-200/50 p-2 overflow-hidden">
                        <div className="px-3 py-2.5 border-b border-neutral-100 mb-1">
                          <div className="flex items-center gap-2.5">
                            
                            {/* آواتار کوچک در منوی باز شده */}
                            <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xs font-black shrink-0 overflow-hidden">
                              {user?.avatar ? (
                                <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                              ) : (
                                user?.name?.[0] || 'ک'
                              )}
                            </div>

                            <div className="flex flex-col min-w-0">
                              <p className="text-[13px] font-bold text-black truncate">{user?.name || 'کاربر'}</p>
                              <p className="text-[11px] text-emerald-600 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                آنلاین
                              </p>
                            </div>
                          </div>
                        </div>
                        <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 text-[13px] text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors">
                          <LayoutDashboard className="w-4 h-4" /> پیشخوان
                        </Link>
                        <Link to="/my-books" className="flex items-center gap-3 px-3 py-2.5 text-[13px] text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors">
                          <BookOpen className="w-4 h-4" /> کتاب‌های من
                        </Link>
                        <Link to="/profile" className="flex items-center gap-3 px-3 py-2.5 text-[13px] text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors">
                          <User className="w-4 h-4" /> پروفایل
                        </Link>
                        <hr className="my-2 border-neutral-100" />
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-[13px] text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <LogOut className="w-4 h-4" /> خروج
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-[13px] font-medium text-neutral-600 hover:text-black px-4 py-2 transition-colors">
                  ورود
                </Link>
                <Link to="/register" className="group flex items-center gap-2 bg-black text-white text-[13px] font-medium px-5 py-2.5 rounded-full overflow-hidden transition-all hover:shadow-lg hover:shadow-black/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>عضویت رایگان</span>
                </Link>
              </>
            )}
          </div>

          {/* ==================== دکمه منوی موبایل ==================== */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 text-black shrink-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="منو"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ==================== منوی موبایل ==================== */}
      <div className={`lg:hidden relative overflow-hidden transition-all duration-500 bg-white border-t border-neutral-100 ${isMobileMenuOpen ? 'max-h-[85vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'}`}>
        
        {/* نمایش پروفایل کاربر در منوی موبایل (فقط اگر لاگین باشد) */}
        {isAuthenticated && (
          <div className="px-6 pt-5">
            <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white text-sm font-black shrink-0 overflow-hidden">
                {user?.avatar ? (
                  <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  user?.name?.[0] || 'ک'
                )}
              </div>
              <div>
                <p className="text-[14px] font-bold text-black">{user?.name || 'کاربر'}</p>
                <p className="text-[11px] text-cyan-900/60">مشاهده و ویرایش پروفایل</p>
              </div>
            </Link>
          </div>
        )}

        {/* جستجو در موبایل */}
        <form onSubmit={handleSearch} className="px-6 pt-4">
          <div className="flex items-center gap-2 bg-neutral-100 rounded-full px-4 py-2.5">
            <Search className="w-4 h-4 text-neutral-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی کتاب..." 
              className="flex-1 bg-transparent text-sm outline-none placeholder-neutral-400" 
            />
          </div>
        </form>

        {/* لینک‌های موبایل */}
        <nav className="flex flex-col px-6 py-4 gap-1">
          <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-sm font-medium text-neutral-700 hover:text-black border-b border-neutral-100">
            خانه
          </NavLink>
          <NavLink to="/books" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-sm font-medium text-neutral-700 hover:text-black border-b border-neutral-100">
            کتاب‌ها
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/exchanges" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between py-3 text-sm font-medium text-neutral-700 hover:text-black border-b border-neutral-100">
                <span className="flex items-center gap-2">
                  <Repeat className="w-4 h-4" /> تبادلات
                </span>
                {exchangeCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 bg-black text-white text-[10px] font-black rounded-full flex items-center justify-center">
                    {exchangeCount}
                  </span>
                )}
              </NavLink>
              <NavLink to="/messages" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between py-3 text-sm font-medium text-neutral-700 hover:text-black border-b border-neutral-100">
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" /> پیام‌ها
                </span>
                {messageCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 bg-black text-white text-[10px] font-black rounded-full flex items-center justify-center">
                    {messageCount}
                  </span>
                )}
              </NavLink>
            </>
          ) : (
            <NavLink to="/how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-sm font-medium text-neutral-700 hover:text-black border-b border-neutral-100">
              چطور کار می‌کند؟
            </NavLink>
          )}

          {isAuthenticated ? (
            <>
              {/* منوی دسترسی به داشبورد در موبایل */}
              <div className="mt-4 mb-2">
                <p className="text-[11px] font-bold text-neutral-400 mb-2 px-1">پنل کاربری</p>
                <NavLink to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 py-2.5 text-sm font-medium text-neutral-700 hover:text-black">
                  <LayoutDashboard className="w-4 h-4" /> داشبورد
                </NavLink>
                <NavLink to="/my-books" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 py-2.5 text-sm font-medium text-neutral-700 hover:text-black">
                  <BookOpen className="w-4 h-4" /> کتاب‌های من
                </NavLink>
              </div>

              <Link to="/add-book" onClick={() => setIsMobileMenuOpen(false)} className="mt-2 flex items-center justify-center gap-2 bg-black text-white text-sm font-medium py-3 rounded-full shadow-md">
                <Plus className="w-4 h-4" /> ثبت کتاب جدید
              </Link>
              <button onClick={handleLogout} className="mt-2 flex items-center justify-center gap-2 bg-red-50 text-red-600 text-sm font-medium py-3 rounded-full">
                <LogOut className="w-4 h-4" /> خروج از حساب
              </button>
            </>
          ) : (
            <div className="flex gap-3 pt-4">
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 text-center py-3 text-sm font-medium border border-neutral-300 text-black hover:border-black rounded-full transition-colors">
                ورود
              </Link>
              <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 text-center py-3 text-sm font-medium bg-black text-white rounded-full hover:bg-neutral-800 transition-colors">
                عضویت
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}