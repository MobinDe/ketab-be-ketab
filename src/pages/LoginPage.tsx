import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, Eye, EyeOff, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth'; // مسیر اصلاح شد

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('لطفاً ایمیل و رمز عبور را وارد کنید.');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const mockUser = { id: 'user_1', name: 'سارا احمدی', email: email };
      const mockToken = 'fake-jwt-token-12345';
      login(mockUser, mockToken);
      navigate('/dashboard');
    } catch (err: unknown) { // خطای any برطرف شد
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('ایمیل یا رمز عبور اشتباه است.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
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
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-6 group">
            <div className="w-14 h-14 bg-cyan-900 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-cyan-900/20">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
          </Link>
          <h1 className="text-[28px] md:text-[32px] font-black text-black mb-2">خوش برگشتی!</h1>
          <p className="text-[14px] text-cyan-900/60">برای ادامه، وارد حساب کاربری‌ات شو</p>
        </div>

        {/* کلاس rounded-4xl جایگزین شد */}
        <div className="bg-white border-2 border-black rounded-4xl p-6 md:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,0.05)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 bg-red-50 text-red-600 p-3.5 rounded-xl text-[13px] font-medium border border-red-100 animate-fade-slide">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-[13px] font-bold text-black mb-2">ایمیل</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-cyan-900/40" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  dir="ltr"
                  disabled={isLoading}
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3.5 pr-11 pl-4 text-[14px] text-left text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all disabled:opacity-50 disabled:bg-gray-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-black mb-2">رمز عبور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-cyan-900/40" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  dir="ltr"
                  disabled={isLoading}
                  className="w-full bg-white border border-cyan-900/20 rounded-xl py-3.5 pr-11 pl-12 text-[14px] text-left text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all disabled:opacity-50 disabled:bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 left-0 pl-4 flex items-center text-cyan-900/40 hover:text-cyan-900 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <button type="button" className="text-[12px] text-cyan-900 font-medium hover:underline hover:text-black transition-colors">
                  رمز عبور را فراموش کرده‌اید؟
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-cyan-900 text-white py-4 rounded-xl text-[14px] font-bold hover:bg-black transition-all mt-4 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  در حال ورود...
                </>
              ) : (
                <>
                  ورود به حساب
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[13px] text-cyan-900 mt-8">
          حساب کاربری نداری؟{' '}
          <Link to="/register" className="font-bold text-black hover:text-cyan-900 hover:underline transition-colors">
            همین حالا ثبت‌نام کن
          </Link>
        </p>
      </div>
    </div>
  );
}