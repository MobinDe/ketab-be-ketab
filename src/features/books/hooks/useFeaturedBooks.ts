import { useQuery } from '@tanstack/react-query';
import type { BookType } from './useBooks';

export function useFeaturedBooks() {
  return useQuery({
    queryKey: ['featuredBooks'],
    queryFn: async () => {
      // استفاده از لینک Raw گیت‌هاب
      const response = await fetch('https://raw.githubusercontent.com/MobinDe/ketab-be-ketab/main/db.json');
      
      if (!response.ok) {
        throw new Error('خطا در دریافت کتاب‌ها از سرور');
      }
      
      const data = await response.json();
      // برای صفحه اصلی، فقط ۸ کتاب اول رو برمی‌گردونیم
      return (data.books as BookType[]).slice(0, 8); 
    },
  });
}