import { apiClient } from '../../../services/api';
import type { Book } from '../../../types';

// ==================== دریافت کتاب‌های ویژه ====================
export const getFeaturedBooks = async (): Promise<Book[]> => {
  const { data } = await apiClient.get<Book[]>('/books', {
    params: {
      status: 'available',
      _sort: 'rating',
      _order: 'desc',
      _limit: 8,
    },
  });
  return data;
};

// ==================== دریافت همه کتاب‌ها با فیلتر ====================
export const getBooks = async (filters?: {
  category?: string;
  q?: string;
  status?: Book['status'];
}): Promise<Book[]> => {
  const { data } = await apiClient.get<Book[]>('/books', { params: filters });
  return data;
};

// ==================== دریافت یک کتاب ====================
export const getBookById = async (id: string): Promise<Book> => {
  const { data } = await apiClient.get<Book>(`/books/${id}`);
  return data;
};