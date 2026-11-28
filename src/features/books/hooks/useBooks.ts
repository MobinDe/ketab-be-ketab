import { useQuery } from '@tanstack/react-query';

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
    queryKey: ['books'],
    queryFn: async () => {
      // استفاده از لینک Raw گیت‌هاب
      const response = await fetch('https://raw.githubusercontent.com/MobinDe/ketab-be-ketab/main/db.json');
      
      if (!response.ok) {
        throw new Error('خطا در دریافت کتاب‌ها از سرور');
      }
      
      const data = await response.json();
      return data.books as BookType[]; // فقط آرایه کتاب‌ها رو جدا می‌کنیم
    },
  });
}