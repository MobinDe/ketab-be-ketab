import { useQuery } from '@tanstack/react-query';
import { getFeaturedBooks } from '../api/bookApi';
import { bookKeys } from '../api/queryKeys';
import type { Book } from '../../../types';

// ==================== تنظیمات پیش‌فرض ====================
const STALE_TIME = 5 * 60 * 1000; // ۵ دقیقه: داده تازه در نظر گرفته می‌شود
const GC_TIME = 30 * 60 * 1000; // ۳۰ دقیقه: بعد از بی‌استفاده شدن، از کش پاک می‌شود
const RETRY_COUNT = 2; // ۲ بار تلاش مجدد در صورت خطا

/**
 * هوک دریافت کتاب‌های ویژه (Featured Books)
 *
 * ویژگی‌ها:
 * - کش هوشمند ۵ دقیقه‌ای (از fetch دوباره جلوگیری می‌کند)
 * - تلاش مجدد خودکار در صورت خطای شبکه
 * - داده قبلی (previousData) تا زمان رسیدن داده جدید حفظ می‌شود
 * - تایپ کامل TypeScript
 *
 * @example
 * const { data, isLoading, isError, refetch } = useFeaturedBooks();
 */
export const useFeaturedBooks = () => {
  return useQuery<Book[], Error>({
    // کلید یکتا از factory
    queryKey: bookKeys.featured(),

    // تابع دریافت داده
    queryFn: getFeaturedBooks,

    // ==================== زمان‌بندی کش ====================
    staleTime: STALE_TIME,
    gcTime: GC_TIME,

    // ==================== تلاش مجدد ====================
    retry: RETRY_COUNT,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    // ^ تأخیر تصاعدی: ۱ ثانیه، ۲ ثانیه، ۴ ثانیه... حداکثر ۳۰ ثانیه

    // ==================== رفتار ====================
    refetchOnWindowFocus: false, // با برگشتن به تب، دوباره fetch نمی‌شود
    refetchOnMount: false, // اگر داده تازه است، با mount دوباره fetch نمی‌شود
    refetchOnReconnect: true, // اگر اینترنت قطع شد و وصل شد، دوباره fetch می‌شود

    // ==================== انتخاب و فیلتر ====================
    // اگر بخواهی روی داده قبل از رسیدن به کامپوننت فیلتر کنی:
    select: (books) => books.slice(0, 8),
  });
};