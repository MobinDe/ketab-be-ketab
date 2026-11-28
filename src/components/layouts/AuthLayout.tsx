import { Outlet, Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 relative">
      {/* لوگوی ساده در بالای صفحه */}
      <div className="p-6">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-10 h-10 bg-cyan-900 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-[18px] text-black tracking-tight">کتاب به کتاب</span>
        </Link>
      </div>

      {/* محتوای فرم لاگین/ثبت‌نام */}
      <main className="flex-1 flex items-center justify-center">
        <Outlet />
      </main>
    </div>
  );
}