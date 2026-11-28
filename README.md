<div align="center">

# 📚 کتاب به کتاب (Book to Book)

**پلتفرم مدرن و مینیمال برای تبادل کتاب‌های خوانده‌شده**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)

</div>

---

## 📖 درباره پروژه

**کتاب به کتاب** یک وب‌اپلیکیشن کاملاً واکنش‌گرا (Responsive) و راست‌چین (RTL) است که به کاربران این امکان را می‌دهد تا کتاب‌های خوانده‌شده و بلااستفاده خود را با کتاب‌های جدید تبادل کنند. بدون پرداخت هزینه، بدون واسطه، فقط با عشق به کلمات!

این پروژه با استفاده از جدیدترین تکنولوژی‌های فرانت‌اند طراحی شده و تجربه کاربری بسیار روان و مدرنی را ارائه می‌دهد.

## 📸 تصاویر پروژه

<div align="center">
  <img src="./public/155940.png" alt="صفحه اصلی" width="48%" style="border-radius: 12px; margin-bottom: 20px;" />
  <img src="./public/160020.png" alt="صفحه کتاب‌ها" width="48%" style="border-radius: 12px; margin-bottom: 20px;" />
</div>

## ✨ ویژگی‌های کلیدی

- 🔐 **سیستم احراز هویت:** ثبت‌نام و ورود کاربران با مدیریت وضعیت (Context API) و ماندگاری در `localStorage`.
- 🔍 **جستجو و فیلتر پیشرفته:** فیلتر کتاب‌ها بر اساس دسته‌بندی، وضعیت کتاب و مرتب‌سازی هوشمند.
- 📚 **مدیریت کتاب‌ها:** قابلیت افزودن کتاب جدید، مشاهده جزئیات و مدیریت قفسه شخصی.
- 🤝 **سیستم تبادل:** ارسال و دریافت درخواست‌های تبادل و مدیریت آن‌ها.
- 💬 **گفتگوی درون‌برنامه‌ای:** صفحه چت اختصاصی برای هماهنگی بین کاربران.
- 👤 **پروفایل کاربری:** امکان ویرایش اطلاعات شخصی و آپلود عکس پروفایل (با ترفند Base64).
- 📱 **طراحی واکنش‌گرا:** بهینه‌سازی شده برای موبایل، تبلت و دسکتاپ با استفاده از Tailwind CSS.

## 🛠 تکنولوژی‌های استفاده شده

- **فریم‌ورک:** React.js
- **زبان برنامه‌نویسی:** TypeScript
- **استایل‌دهی:** Tailwind CSS
- **مسیریابی:** React Router DOM (v6)
- **مدیریت دیتا و API:** TanStack Query (React Query)
- **آیکون‌ها:** Lucide React
- **ابزار بیلد:** Vite

## 🚀 راه‌اندازی پروژه در سیستم لوکال

برای اجرای این پروژه روی سیستم خود، مراحل زیر را دنبال کنید:

**۱. کلون کردن پروژه:**
```bash
git clone https://github.com/YOUR_USERNAME/book-to-book.git
cd book-to-book
۲. نصب پکیج‌ها:

bash
npm install
۳. اجرای سرور فرانت‌اند (Vite):

bash
npm run dev
۴. اجرای سرور فیک دیتابیس (JSON Server):


bash
npx json-server --watch db.json --port 3001
📂 ساختار پوشه‌ها (خلاصه)
text
src/
 ├── components/   # کامپوننت‌های مشترک (کارت کتاب، هدر، لایوت‌ها)
 ├── contexts/     # مدیریت وضعیت لاگین (AuthContext)
 ├── hooks/        # هوک‌های سفارشی (useAuth, useBooks و ...)
 ├── pages/        # صفحات اصلی سایت (Home, Books, Dashboard, ...)
 ├── types/        # تایپ‌های TypeScript
 └── App.tsx       # مسیریابی اصلی و تنظیمات Provider ها