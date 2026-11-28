import { Outlet, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, PlusCircle, Repeat, MessageCircle, 
   ArrowLeft, ShieldCheck
} from 'lucide-react';
import Header from './Header';
import { useAuth } from '../../hooks/useAuth';

export default function DashboardLayout() {
  const { user } = useAuth();

  const sidebarLinks = [
    { path: '/dashboard', label: 'داشبورد', icon: LayoutDashboard },
    { path: '/add-book', label: 'ثبت کتاب جدید', icon: PlusCircle },
    { path: '/exchanges', label: 'مدیریت تبادل‌ها', icon: Repeat },
    { path: '/messages', label: 'صندوق پیام‌ها', icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]" dir="rtl">
      <Header />
      
      {/* یک پدینگ پایین برای موبایل که منو روی محتوا نیفتد */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col md:flex-row gap-6 md:gap-8 pb-24 md:pb-10">
        
        {/* ==================== سایدبار (دسکتاپ) ==================== */}
        <aside className="hidden md:block w-72 shrink-0">
          <div className="bg-white border border-cyan-900/10 rounded-[2rem] p-4 shadow-sm sticky top-24 overflow-hidden">
            
            {/* بخش پروفایل کاربر در سایدبار */}
            <div className="relative bg-cyan-900 rounded-2xl p-5 mb-6 overflow-hidden">
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
              
              <div className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-2xl font-black mb-3 ring-4 ring-cyan-900/50">
                  {user?.name?.[0] || 'ک'}
                </div>
                <h3 className="text-[15px] font-black text-white">{user?.name || 'کاربر'}</h3>
                <p className="text-[11px] text-white/70 flex items-center justify-center gap-1 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> کاربر تایید شده
                </p>
              </div>
            </div>

            {/* لینک‌های منو */}
            <div className="space-y-1.5 px-2">
              {sidebarLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `group flex items-center justify-between px-4 py-3.5 rounded-xl text-[14px] font-bold transition-all duration-300 relative ${
                      isActive 
                        ? 'bg-cyan-900/5 text-cyan-900' 
                        : 'text-cyan-900/60 hover:bg-cyan-900/5 hover:text-cyan-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* نشانگر سمت راست برای لینک فعال */}
                      {isActive && (
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-cyan-900 rounded-l-full" />
                      )}
                      
                      <div className="flex items-center gap-3">
                        <link.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-cyan-900' : 'text-cyan-900/50'}`} />
                        {link.label}
                      </div>
                      
                      {isActive && <ArrowLeft className="w-4 h-4 text-cyan-900" />}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
            
            <div className="h-px bg-cyan-900/10 my-5 mx-2" />
            
            {/* لینک‌های پایین سایدبار */}
           
          </div>
        </aside>

        {/* ==================== محتوای اصلی ==================== */}
        <main className="flex-1 min-w-0">
          {/* این باکس باعث می‌شود محتوای صفحات داخل یک کارت سفید و تمیز قرار بگیرد */}
          <div className="bg-transparent md:bg-white md:border md:border-cyan-900/10 md:rounded-[2rem] md:p-8 md:shadow-sm min-h-[600px]">
            <Outlet />
          </div>
        </main>
      </div>

      {/* ==================== منوی ناوبری پایین (فقط موبایل) ==================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-cyan-900/10 z-50 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-around px-2 py-1.5">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 p-2 rounded-xl min-w-[70px] transition-all ${
                  isActive ? 'text-cyan-900' : 'text-cyan-900/40 hover:text-cyan-900/70'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`p-1.5 rounded-lg transition-colors ${isActive ? 'bg-cyan-900/10' : ''}`}>
                    <link.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={`text-[10px] ${isActive ? 'font-black' : 'font-bold'}`}>{link.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}