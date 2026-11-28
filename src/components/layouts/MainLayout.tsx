import { Outlet } from 'react-router-dom';
import Header from './Header'; // مطمئن شوید این فایل در همین پوشه (layouts) هست

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans" dir="rtl">
      <Header /> {/* هدر اینجا صدا زده می‌شود */}
      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white text-center py-6 mt-auto">
        <p className="text-sm text-gray-400">© 2024 کتاب به کتاب</p>
      </footer>
    </div>
  );
}