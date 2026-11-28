import { Link } from 'react-router-dom';
import {  Search } from 'lucide-react';

// دیتای فیک برای لیست چت‌ها
const chatList = [
  {
    id: '1',
    name: 'سارا احمدی',
    avatar: 'س',
    lastMessage: 'کتاب من در حد نو هست، کجا هماهنگ کنیم؟',
    time: '۱۰:۳۵',
    unread: 2,
  },
  {
    id: '2',
    name: 'علی محمدی',
    avatar: 'ع',
    lastMessage: 'سلام، کتاب ۱۹۸۴ رو هنوز برای تبادل داری؟',
    time: 'دیروز',
    unread: 0,
  },
  {
    id: '3',
    name: 'مریم رضایی',
    avatar: 'م',
    lastMessage: 'ممنون از تبادل خوبت، کتاب عالی بود!',
    time: '۳ روز پیش',
    unread: 0,
  }
];

export default function MessagesPage() {
  return (
    <div className="max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-[28px] md:text-[32px] font-black text-black leading-tight mb-2">
          پیام‌های من
        </h1>
        <p className="text-[14px] text-cyan-900/60">
          گفتگوهای خود با سایر کاربران را مدیریت کنید.
        </p>
      </div>

      <div className="bg-white border border-cyan-900/10 rounded-3xl overflow-hidden shadow-sm">
        {/* نوار جستجو */}
        <div className="p-4 border-b border-cyan-900/10">
          <div className="flex items-center gap-2 bg-cyan-900/5 rounded-xl px-4 py-2.5">
            <Search className="w-4 h-4 text-cyan-900/50" />
            <input 
              type="text" 
              placeholder="جستجو در پیام‌ها..." 
              className="flex-1 bg-transparent text-[13px] outline-none placeholder-cyan-900/40 text-black" 
            />
          </div>
        </div>

        {/* لیست چت‌ها */}
        <div className="divide-y divide-cyan-900/10">
          {chatList.map((chat) => (
            <Link 
              key={chat.id} 
              to={`/chat/${chat.id}`}
              className="flex items-center gap-4 p-4 hover:bg-cyan-900/5 transition-colors group"
            >
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-cyan-900 text-white flex items-center justify-center font-black text-lg">
                  {chat.avatar}
                </div>
                {chat.unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {chat.unread}
                  </span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[14px] font-bold text-black truncate">{chat.name}</h3>
                  <span className="text-[11px] text-cyan-900/50 shrink-0">{chat.time}</span>
                </div>
                <p className={`text-[13px] truncate ${chat.unread > 0 ? 'text-black font-bold' : 'text-cyan-900/60'}`}>
                  {chat.lastMessage}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}