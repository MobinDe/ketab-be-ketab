import { useQuery } from '@tanstack/react-query';

// تایپ کتاب (بر اساس دیتابیس شما)
export interface BookType {
  id: string;
  title: string;
  author: string;
  cover: string;
  city: string;
  condition: string;
  category: string;
  owner: string;
}

export function useBooks() {
  return useQuery({
    queryKey: ['books'], // کلید کش برای کتاب‌ها
    queryFn: async () => {
      // آدرس API بک‌اند خودت رو اینجا بذار (پورت 3001 معمولاً برای json-server هست)
      // اگر Express داری ممکنه /api/books باشه
      const response = await fetch('http://localhost:3001/books');
      
      if (!response.ok) {
        throw new Error('خطا در دریافت کتاب‌ها از سرور');
      }
      
      return response.json() as Promise<BookType[]>;
    },
  });
}