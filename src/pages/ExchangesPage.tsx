import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Inbox, Send, Clock, CheckCircle2, XCircle, MessageCircle } from 'lucide-react';

// ۱. تعریف تایپ برای درخواست‌های تبادل
type RequestStatus = 'pending' | 'accepted' | 'rejected';

interface ExchangeRequest {
  id: number;
  requesterName?: string;
  requesterAvatar?: string;
  ownerName?: string;
  ownerAvatar?: string;
  bookTitle: string;
  myBookTitle: string;
  status: RequestStatus;
  date: string;
}

// دیتای فیک برای درخواست‌ها
const incomingRequests: ExchangeRequest[] = [
  {
    id: 1,
    requesterName: 'علی محمدی',
    requesterAvatar: 'ع',
    bookTitle: 'ملت عشق',
    myBookTitle: 'کیمیاگر',
    status: 'pending',
    date: '۲ ساعت پیش',
  },
  {
    id: 2,
    requesterName: 'مریم رضایی',
    requesterAvatar: 'م',
    bookTitle: 'صد سال تنهایی',
    myBookTitle: 'بوف کور',
    status: 'accepted',
    date: 'دیروز',
  }
];

const outgoingRequests: ExchangeRequest[] = [
  {
    id: 3,
    ownerName: 'رضا کریمی',
    ownerAvatar: 'ر',
    bookTitle: '1984',
    myBookTitle: 'دنیای سوفی',
    status: 'pending',
    date: '۳ روز پیش',
  }
];

export default function ExchangesPage() {
  const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing'>('incoming');

  const tabs = [
    { id: 'incoming', label: 'درخواست‌های دریافتی', icon: Inbox, count: incomingRequests.length },
    { id: 'outgoing', label: 'درخواست‌های ارسالی', icon: Send, count: outgoingRequests.length },
  ];

  const currentData: ExchangeRequest[] = activeTab === 'incoming' ? incomingRequests : outgoingRequests;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-[13px] font-bold text-cyan-900 hover:text-black mb-8 transition-colors">
        <ArrowRight className="w-4 h-4" />
        بازگشت به داشبورد
      </Link>

      <div className="mb-8">
        <h1 className="text-[32px] md:text-[40px] font-black text-black leading-tight mb-2">
          مدیریت تبادل‌ها
        </h1>
        <p className="text-[14px] text-cyan-900/60">
          درخواست‌های تبادل کتاب خود را اینجا بررسی کنید.
        </p>
      </div>

      {/* تب‌ها */}
      <div className="flex items-center gap-2 mb-8 bg-white border border-cyan-900/10 p-1.5 rounded-2xl w-full sm:w-fit overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'incoming' | 'outgoing')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-cyan-900 text-white shadow-md'
                : 'text-cyan-900/70 hover:bg-cyan-900/5 hover:text-cyan-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? 'bg-white/20' : 'bg-cyan-900/10'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* لیست درخواست‌ها */}
      <div className="space-y-4">
        {currentData.length === 0 ? (
          <div className="bg-white border border-dashed border-cyan-900/30 rounded-3xl p-12 text-center">
            <Inbox className="w-12 h-12 mx-auto mb-4 text-cyan-900/30" />
            <h3 className="text-[16px] font-bold text-black mb-1">هیچ درخواستی وجود ندارد</h3>
            <p className="text-[13px] text-cyan-900/60">به محض دریافت درخواست جدید، در اینجا نمایش داده می‌شود.</p>
          </div>
        ) : (
          // ۲. حذف any و استفاده از تایپ ExchangeRequest
          currentData.map((req: ExchangeRequest) => (
            <div key={req.id} className="bg-white border border-cyan-900/10 rounded-2xl p-5 md:p-6 hover:border-cyan-900 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              {/* اطلاعات درخواست‌دهنده و کتاب */}
              <div className="flex items-center gap-4 md:gap-6 flex-1">
                <div className="w-12 h-12 rounded-full bg-cyan-900 text-white flex items-center justify-center font-black text-lg shrink-0">
                  {activeTab === 'incoming' ? req.requesterAvatar : req.ownerAvatar}
                </div>
                
                <div>
                  <p className="text-[13px] text-cyan-900/60 mb-1">
                    {activeTab === 'incoming' ? 'درخواست از طرف' : 'درخواست به'} <strong className="text-black">{activeTab === 'incoming' ? req.requesterName : req.ownerName}</strong>
                  </p>
                  <div className="flex items-center gap-2 text-[14px] font-bold text-black">
                    <span className="px-2 py-1 bg-cyan-900/5 rounded-md text-cyan-900 text-[12px]">{activeTab === 'incoming' ? req.myBookTitle : req.myBookTitle}</span>
                    <ArrowRight className="w-4 h-4 text-cyan-900/40 rotate-180" />
                    <span className="px-2 py-1 bg-cyan-900/5 rounded-md text-cyan-900 text-[12px]">{activeTab === 'incoming' ? req.bookTitle : req.bookTitle}</span>
                  </div>
                </div>
              </div>

              {/* وضعیت و اکشن‌ها */}
              <div className="flex items-center justify-between md:justify-end gap-4 md:gap-6 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-cyan-900/10">
                <div className="flex items-center gap-1.5 text-[12px] text-cyan-900/60">
                  <Clock className="w-3.5 h-3.5" />
                  {req.date}
                </div>

                {/* نمایش وضعیت */}
                {req.status === 'pending' && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-full text-[11px] font-bold">
                    <Clock className="w-3.5 h-3.5" /> در انتظار پاسخ
                  </span>
                )}
                {req.status === 'accepted' && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-600 rounded-full text-[11px] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> پذیرفته شده
                  </span>
                )}
                {req.status === 'rejected' && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-[11px] font-bold">
                    <XCircle className="w-3.5 h-3.5" /> رد شده
                  </span>
                )}

                {/* دکمه‌های اکشن (فقط برای درخواست‌های دریافتیِ در انتظار) */}
                {activeTab === 'incoming' && req.status === 'pending' && (
                  <div className="flex items-center gap-2">
                    <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors" title="قبول تبادل">
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="رد تبادل">
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {/* دکمه چت (اگر پذیرفته شده) */}
                {req.status === 'accepted' && (
                  <Link to="/chat" className="p-2 bg-cyan-900 text-white rounded-lg hover:bg-black transition-colors" title="گفتگو">
                    <MessageCircle className="w-5 h-5" />
                  </Link>
                )}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}