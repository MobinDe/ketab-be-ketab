import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, BookOpen } from 'lucide-react';

// دیتای فیک برای کتاب‌های کاربر
const initialBooks = [
  { id: 3, title: 'کیمیاگر', author: 'پائولو کوئلیو', cover: '/images/books/3.jpg', status: 'available', category: 'رمان' },
  { id: 4, title: 'بوف کور', author: 'صادق هدایت', cover: '/images/books/4.jpg', status: 'exchanged', category: 'رمان' },
  { id: 11, title: '۱۹۸۴', author: 'جورج اورول', cover: '/images/books/11.jpg', status: 'available', category: 'رمان' },
  { id: 1, title: 'ملت عشق', author: 'الیف شافاک', cover: '/images/books/1.jpg', status: 'exchanging', category: 'رمان' },
];

export default function MyBooksPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState(initialBooks);

  const handleDelete = (id: number) => {
    if (window.confirm('آیا از حذف این کتاب مطمئن هستید؟')) {
      setBooks(books.filter((b) => b.id !== id));
    }
  };

  const filteredBooks = books.filter((book) => {
    const matchesTab = activeTab === 'all' || book.status === activeTab;
    const matchesSearch = book.title.includes(searchQuery) || book.author.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available': return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-[10px] font-bold">فعال</span>;
      case 'exchanging': return <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-md text-[10px] font-bold">در حال تبادل</span>;
      case 'exchanged': return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-[10px] font-bold">تبادل شده</span>;
      default: return null;
    }
  };

  return (
    <div className="w-full animate-fade-slide">
      {/* هدر صفحه */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[24px] md:text-[32px] font-black text-black">کتاب‌های من</h1>
          <p className="text-[14px] text-cyan-900/60 mt-1">مدیریت و ویرایش کتاب‌های موجود در قفسه شما</p>
        </div>
        <Link
          to="/add-book"
          className="flex items-center justify-center gap-2 bg-cyan-900 text-white px-6 py-3 rounded-xl text-[13px] font-bold hover:bg-black transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" /> افزودن کتاب جدید
        </Link>
      </div>

      {/* نوار ابزار (تب‌ها و جستجو) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-2 rounded-2xl border border-cyan-900/10">
        <div className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          {[
            { id: 'all', label: 'همه' },
            { id: 'available', label: 'فعال' },
            { id: 'exchanging', label: 'در حال تبادل' },
            { id: 'exchanged', label: 'تبادل شده' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id ? 'bg-cyan-900 text-white shadow-md' : 'text-cyan-900/60 hover:bg-cyan-900/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-900/40" />
          <input
            type="text"
            placeholder="جستجوی کتاب..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-cyan-900/5 rounded-xl py-2.5 pr-10 pl-4 text-[13px] outline-none focus:ring-1 focus:ring-cyan-900 transition-all"
          />
        </div>
      </div>

      {/* گرید کتاب‌ها */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredBooks.map((book) => (
            <div key={book.id} className="group bg-white border border-cyan-900/10 rounded-2xl overflow-hidden hover:border-cyan-900 hover:shadow-lg transition-all flex flex-col">
              <div className="relative aspect-[4/5] bg-cyan-900/5 overflow-hidden">
                <img
                  src={book.cover}
                  alt={book.title}
                  onError={(e) => { (e.target as HTMLImageElement).src = '/images/books/default.jpg'; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">{getStatusBadge(book.status)}</div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex-1">
                  <h3 className="font-bold text-[16px] text-black mb-1">{book.title}</h3>
                  <p className="text-[13px] text-cyan-900/60">{book.author}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-cyan-900/10">
                  <Link
                    to={`/books/${book.id}`}
                    className="flex items-center justify-center bg-cyan-900/5 text-cyan-900 py-2 rounded-lg text-[12px] font-bold hover:bg-cyan-900/10 transition-colors col-span-1"
                  >
                    جزئیات
                  </Link>
                  <button className="flex items-center justify-center bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(book.id)}
                    className="flex items-center justify-center bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-dashed border-cyan-900/20 rounded-3xl p-12 text-center flex flex-col items-center justify-center">
          <BookOpen className="w-12 h-12 text-cyan-900/20 mb-4" />
          <h3 className="text-[16px] font-bold text-black mb-2">هیچ کتابی پیدا نشد</h3>
          <p className="text-[13px] text-cyan-900/60 mb-6">شما هنوز کتابی در این دسته‌بندی ندارید یا نتیجه‌ای برای جستجو یافت نشد.</p>
          <button onClick={() => { setActiveTab('all'); setSearchQuery(''); }} className="text-cyan-900 font-bold text-[13px] hover:underline">
            نمایش همه کتاب‌ها
          </button>
        </div>
      )}
    </div>
  );
}