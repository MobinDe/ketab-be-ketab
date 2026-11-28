import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowRight,
  ImagePlus,
  AlertCircle,
  CheckCircle2,
  MapPin,
} from "lucide-react";

export default function AddBookPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "رمان",
    condition: "در حد نو",
    description: "",
    city: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.title || !formData.author || !formData.city) {
      setError("لطفاً عنوان، نویسنده و شهر را وارد کنید.");
      return;
    }

    setIsSubmitting(true);

    // شبیه‌سازی ارسال به سرور
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => navigate("/dashboard"), 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-black text-black mb-2">
          کتاب شما با موفقیت ثبت شد!
        </h2>
        <p className="text-cyan-900/60 mb-6">در حال انتقال به پنل کاربری...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* هدر صفحه */}
      <div className="mb-10">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-[13px] font-bold text-cyan-900 hover:text-black mb-4 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به داشبورد
        </Link>
        <h1 className="text-[32px] md:text-[40px] font-black text-black leading-tight">
          ثبت کتاب جدید
        </h1>
        <p className="text-[14px] text-cyan-900/60 mt-2">
          مشخصات کتابی که می‌خواهی تبادل کنی را وارد کن.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-[1fr_1.5fr] gap-8"
      >
        {/* ستون عکس (سمت راست در دسکتاپ) */}
        <div className="space-y-4">
          <div className="bg-white border-2 border-dashed border-cyan-900/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center aspect-[3/4] hover:bg-cyan-900/[0.02] transition-colors cursor-pointer group relative overflow-hidden">
            <div className="w-16 h-16 bg-cyan-900/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ImagePlus className="w-8 h-8 text-cyan-900" />
            </div>
            <p className="text-[14px] font-bold text-black mb-1">
              آپلود عکس جلد
            </p>
            <p className="text-[12px] text-cyan-900/50">
              JPG یا PNG (حداکثر ۲ مگابایت)
            </p>
            <input
              type="file"
              className="absolute inset-0 opacity-0 cursor-pointer"
              accept="image/*"
            />
          </div>

          <div className="bg-cyan-900/5 border border-cyan-900/10 rounded-2xl p-4 text-[12px] text-cyan-900/70 leading-relaxed">
            <strong className="text-cyan-900 block mb-1">نکته:</strong>
            عکسی انتخاب کن که جلد کتاب به وضوح در آن مشخص باشد. این عکس در صفحه
            کتاب به سایر کاربران نمایش داده می‌شود.
          </div>
        </div>

        {/* ستون فرم (سمت چپ در دسکتاپ) */}
        <div className="bg-white border border-cyan-900/10 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-xl text-[13px] font-medium border border-red-100">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-[13px] font-bold text-black mb-2">
                عنوان کتاب *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="مثلاً: ملت عشق"
                className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 px-4 text-[14px] text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
              />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-black mb-2">
                نویسنده *
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="مثلاً: الیف شافاک"
                className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 px-4 text-[14px] text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-[13px] font-bold text-black mb-2">
                دسته‌بندی
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 px-4 text-[14px] text-black outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all cursor-pointer appearance-none"
              >
                <option value="رمان">رمان و داستان</option>
                <option value="روانشناسی">روانشناسی و خودیاری</option>
                <option value="تاریخ">تاریخ و سیاست</option>
                <option value="فلسفه">فلسفه</option>
                <option value="شعر">شعر و ادبیات</option>
                <option value="کودک">کودک و نوجوان</option>
                <option value="علمی">علمی و تخصصی</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-bold text-black mb-2">
                وضعیت کتاب
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 px-4 text-[14px] text-black outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all cursor-pointer appearance-none"
              >
                <option value="نو">نو (آکبند)</option>
                <option value="در حد نو">در حد نو</option>
                <option value="کارکرده">کارکرده (سالم)</option>
                <option value="دارای خط‌خوردگی">دارای خط‌خوردگی</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-black mb-2 flex items-center justify-between">
              <span>شهر *</span>
              <span className="text-[11px] text-cyan-900/50 font-normal">
                برای هماهنگی تحویل
              </span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <MapPin className="w-5 h-5 text-cyan-900/40" />
              </div>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="مثلاً: تهران"
                className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 pr-11 pl-4 text-[14px] text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-black mb-2">
              توضیحات (اختیاری)
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="چند خط درباره این کتاب بنویس..."
              rows={3}
              className="w-full bg-white border border-cyan-900/20 rounded-xl py-3 px-4 text-[14px] text-black placeholder-cyan-900/30 outline-none focus:border-cyan-900 focus:ring-1 focus:ring-cyan-900 transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-cyan-900 text-white py-4 rounded-xl text-[14px] font-bold hover:bg-black transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                در حال ثبت...
              </span>
            ) : (
              "ثبت کتاب و افزودن به قفسه"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
