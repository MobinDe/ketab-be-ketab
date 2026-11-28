import { apiClient } from '../services/api'
import type { Book } from '../types'

// دریافت کتاب‌های ویژه (۸ تا)
export const getFeaturedBooks = async (): Promise<Book[]> => {
  const { data } = await apiClient.get('/books', {
    params: { _limit: 8, status: 'available' },
  })
  return data
}

// دریافت همه کتاب‌ها با فیلترهای اختیاری
export const getBooks = async (filters?: {
  category?: string
  q?: string
}): Promise<Book[]> => {
  const { data } = await apiClient.get('/books', { params: filters })
  return data
}

// دریافت یک کتاب
export const getBookById = async (id: string): Promise<Book> => {
  const { data } = await apiClient.get(`/books/${id}`)
  return data
}