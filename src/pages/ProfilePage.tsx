import { useState, useRef } from 'react';
import { User, Mail, MapPin, Camera, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: user?.name || 'سارا احمدی',
    email: user?.email || 'sara@example.com',
    city: 'تهران',
    bio: 'عاشق کتاب‌های رمان و فلسفه. همیشه در حال خواندن!',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // تابع تبدیل عکس به Base64 و ذخیره آن
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // محدودیت ۲ مگابایت
      if (file.size > 2 * 1024 * 1024) {
        alert('حجم عکس نباید بیشتر از ۲ مگابایت باشد.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        // ذخیره عکس در کانتکست
        updateUser({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // شبیه‌سازی ذخیره نام و سایر اطلاعات
    setTimeout(() => {
      updateUser({ name: formData.name });
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-slide">
      <div className="mb-8">
        <h1 className="text-[24px] md:text-[32px] font-black text-black">پروفایل من</h1>
        <p className="text-[14px] text-cyan-900/60 mt-1">اطلاعات شخصی و عمومی خود را مدیریت کنید.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* بخش عکس پروفایل */}
        <div className="bg-white border border-cyan-900/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          
          {/* نمایش عکس پروفایل */}
          <div 
            className="relative group cursor-pointer shrink-0" 
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-cyan-900 text-white flex items-center justify-center text-4xl font-black overflow-hidden ring-4 ring-cyan-900/10">
              {user?.avatar ? (
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                formData.name[0]
              )}
            </div>
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* فرم آپلود */}
          <div className="text-center md:text-right">
            <h3 className="text-[18px] font-bold text-black mb-1">عکس پروفایل</h3>
            <p className="text-[13px] text-cyan-900/60 mb-3">یک عکس واضح از خودتان آپلود کنید (حداکثر ۲ مگابایت).</p>
            
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
            />
            
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()}
              className="text-[12px] font-bold text-cyan-900 bg-cyan-900/5 px-4 py-2 rounded-lg hover:bg-cyan-900/10 transition-colors"
            >
              انتخاب عکس جدید
            </button>
          </div>
        </div>

        {/* فرم اطلاعات */}
        <div className="bg-white border border-cyan-900/10 rounded-3xl p-6 md:p-8 space-y-5">
          
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-[13px] font-bold text-black mb-2">نام و نام خانوادگی</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-900/40" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-12 pl-4 text-[14px] outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-[13px] font-bold text-black mb-2">ایمیل (غیرقابل تغییر)</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-900/40" />
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  dir="ltr"
                  className="w-full bg-gray-50 border border-cyan-900/10 rounded-xl py-3 pr-12 pl-4 text-[14px] text-gray-500 text-left outline-none cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-black mb-2">شهر</label>
            <div className="relative">
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-900/40" />
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-12 pl-4 text-[14px] outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-black mb-2">درباره من</label>
            <textarea
              rows={4}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="چند خط درباره خودتان و علایق‌تان بنویسید..."
              className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 px-4 text-[14px] outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all resize-none"
            />
          </div>
          
          {/* بخش امنیت */}
          <div className="pt-4 border-t border-cyan-900/10">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                      <ShieldCheck className="w-5 h-5" />
                   </div>
                   <div>
                     <p className="text-[14px] font-bold text-black">حساب شما تایید شده است</p>
                     <p className="text-[12px] text-cyan-900/60">شماره موبایل و ایمیل شما تایید شده‌اند.</p>
                   </div>
                </div>
                <button type="button" className="text-[12px] font-bold text-cyan-900 hover:underline">تغییر رمز عبور</button>
             </div>
          </div>

        </div>

        {/* دکمه ذخیره */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isSaving}
            className="flex-1 md:flex-none md:w-48 bg-cyan-900 text-white py-3.5 rounded-xl text-[14px] font-bold hover:bg-black transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isSaving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </button>
          
          {showSuccess && (
            <span className="flex items-center gap-1.5 text-green-600 text-[13px] font-bold animate-fade-slide">
              <CheckCircle2 className="w-4 h-4" /> با موفقیت ذخیره شد
            </span>
          )}
        </div>

      </form>
    </div>
  );
}