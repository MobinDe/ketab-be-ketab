import { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
// ۱. ایمپورت MoreVertical حذف شد
import { ArrowRight, Send, BookOpen, ShieldCheck } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

export default function ChatPage() {
  const { id } = useParams<{ id: string }>();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  // ۲. مقدار اولیه isLoading را true گذاشتیم تا نیازی به صدا زدن آن در useEffect نباشد
  const [isLoading, setIsLoading] = useState(true); 
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // setIsLoading(true) از اینجا حذف شد تا ارور React رفع شود
    
    const fetchMessages = async () => {
      console.log(`در حال دریافت پیام‌های چت با آیدی: ${id}`);
      
      // شبیه‌سازی تاخیر شبکه
      await new Promise(resolve => setTimeout(resolve, 800)); 
      
      setMessages([
        { id: 1, text: 'سلام! دیدم کتاب «ملت عشق» رو برای تبادل گذاشتی. من کتاب «کیمیاگر» رو دارم، مایلی تبادل کنیم؟', sender: 'other', time: '۱۰:۳۰' },
        { id: 2, text: 'سلام سارا جان. آره حتماً! کیمیاگر رو خیلی دوست دارم.', sender: 'me', time: '۱۰:۳۲' },
      ]);
      // اینجا مجاز است چون بعد از یک عملیات Async (await) صدا زده می‌شود
      setIsLoading(false); 
    };

    fetchMessages();
  }, [id]);

  // اسکرول خودکار به آخرین پیام
  useEffect(() => {
    if (!isLoading) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msgText = newMessage;
    setNewMessage(''); 

    const newMsg: Message = {
      id: Date.now(),
      text: msgText,
      sender: 'me',
      time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10 h-[calc(100vh-80px)] flex flex-col">
      {/* هدر چت */}
      <div className="bg-white border border-cyan-900/10 rounded-t-3xl p-4 md:p-5 flex items-center justify-between shadow-sm z-10 shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/exchanges" className="p-2 bg-cyan-900/5 text-cyan-900 rounded-xl hover:bg-cyan-900 hover:text-white transition-colors">
            <ArrowRight className="w-5 h-5" />
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-cyan-900 text-white flex items-center justify-center font-black text-lg">
                س
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                <div className="w-full h-full bg-green-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
            <div>
              <h2 className="text-[14px] font-bold text-black flex items-center gap-2">
                سارا احمدی
                <ShieldCheck className="w-4 h-4 text-cyan-900" />
              </h2>
              <p className="text-[11px] text-cyan-900/60">آنلاین</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 bg-cyan-900/5 px-3 py-1.5 rounded-lg text-[11px] text-cyan-900 font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            تبادل: ملت عشق ↔ کیمیاگر
          </div>
        </div>
      </div>

      {/* بدنه پیام‌ها */}
      {/* ۳. کلاس bg-cyan-900/[0.02] به bg-cyan-900/2 تغییر کرد */}
      <div className="flex-1 bg-cyan-900/2 border-x border-cyan-900/10 overflow-y-auto p-4 md:p-6 space-y-6">
        {isLoading ? (
           <div className="flex items-center justify-center h-full">
             <div className="w-8 h-8 border-4 border-cyan-900 border-t-transparent rounded-full animate-spin"></div>
           </div>
        ) : messages.length === 0 ? (
          <div className="text-center text-cyan-900/50 text-sm mt-10">هنوز پیامی ارسال نشده است.</div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[85%] md:max-w-[70%] ${msg.sender === 'me' ? 'items-start' : 'items-end'} flex flex-col gap-1`}>
                <div
                  className={`px-4 py-3 rounded-2xl text-[13px] leading-relaxed ${
                    msg.sender === 'me'
                      ? 'bg-cyan-900 text-white rounded-tr-sm'
                      : 'bg-white text-black border border-cyan-900/10 rounded-tl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-cyan-900/40 font-medium px-1" dir="ltr">
                  {msg.time}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* فرم ارسال پیام */}
      <div className="bg-white border border-cyan-900/10 rounded-b-3xl p-3 md:p-4 shrink-0 shadow-sm">
        <form onSubmit={handleSendMessage} className="flex items-center gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="پیامی بنویسید..."
            className="flex-1 bg-cyan-900/5 border-none rounded-xl py-3.5 px-5 text-[14px] text-black placeholder-cyan-900/40 outline-none focus:ring-1 focus:ring-cyan-900 transition-all"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="w-12 h-12 bg-cyan-900 text-white rounded-xl flex items-center justify-center hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <Send className="w-5 h-5 -ml-1" />
          </button>
        </form>
      </div>
    </div>
  );
}