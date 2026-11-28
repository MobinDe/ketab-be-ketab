import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; 
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './hooks/useAuth';

// ایمپورت Layoutها
import MainLayout from './components/layouts/MainLayout';
import AuthLayout from './components/layouts/AuthLayout';
import DashboardLayout from './components/layouts/DashboardLayout';

// ایمپورت صفحات عمومی
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BookDetailsPage from './pages/BookDetailsPage';

// ایمپورت صفحات احراز هویت
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// ایمپورت صفحات داشبورد (نیازمند لاگین)
import DashboardPage from './pages/DashboardPage';
import MyBooksPage from './pages/MyBooksPage'; // صفحه جدید
import ProfilePage from './pages/ProfilePage'; // صفحه جدید
import AddBookPage from './pages/AddBookPage';
import ExchangesPage from './pages/ExchangesPage';
import MessagesPage from './pages/MessagesPage';
import ChatPage from './pages/ChatPage';

// صفحه 404
import NotFoundPage from './pages/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

// کامپوننت محافظ برای صفحاتی که نیاز به لاگین دارند
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* ================= ۱. بخش عمومی (با هدر و فوتر) ================= */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/books" element={<BooksPage />} />
              <Route path="/books/:id" element={<BookDetailsPage />} />
            </Route>

            {/* ================= ۲. بخش احراز هویت (بدون هدر) ================= */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* ================= ۳. بخش داشبورد (با سایدبار و نیازمند لاگین) ================= */}
            <Route element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/my-books" element={<MyBooksPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/add-book" element={<AddBookPage />} />
              <Route path="/exchanges" element={<ExchangesPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/chat/:id" element={<ChatPage />} />
            </Route>

            {/* ================= ۴. صفحه 404 ================= */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}