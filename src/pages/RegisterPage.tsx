import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, User, ArrowRight, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password) {
      setError('لطفاً همه فیلدها را پر کنید.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('رمز عبور و تکرار آن یکسان نیستند.');
      return;
    }

    // منطق ثبت‌نام در دیتابیس
    console.log('Register attempt:', formData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-12 bg-cyan-900 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </Link>
          <h1 className="text-[28px] font-black text-black mb-2">به ما بپیوند!</h1>
          <p className="text-[14px] text-cyan-900/60">
            اولین قدم برای تبادل کتاب‌هایت را بردار
          </p>
        </div>

        <div className="bg-white border-2 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,0.05)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-xl text-[13px] font-medium border border-red-100">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-[13px] font-bold text-black mb-1.5">نام و نام خانوادگی</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-cyan-900/40" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="مثلاً: سارا احمدی"
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-11 pl-4 text-[14px] text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-black mb-1.5">ایمیل</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-cyan-900/40" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  dir="ltr"
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-11 pl-4 text-[14px] text-left text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-black mb-1.5">رمز عبور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-cyan-900/40" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  dir="ltr"
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-11 pl-4 text-[14px] text-left text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-black mb-1.5">تکرار رمز عبور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-cyan-900/40" />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  dir="ltr"
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-11 pl-4 text-[14px] text-left text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-cyan-900 text-white py-3.5 rounded-xl text-[14px] font-bold hover:bg-black transition-colors mt-4"
            >
              ثبت‌نام
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </form>
        </div>

        <p className="text-center text-[13px] text-cyan-900 mt-6">
          قبلاً ثبت‌نام کرده‌ای؟{' '}
          <Link to="/login" className="font-bold text-black hover:underline">
            وارد شو
          </Link>
        </p>
      </div>
    </div>
  );
}