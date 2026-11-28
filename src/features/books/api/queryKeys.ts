// ==================== Query Key Factory ====================
// الگوی توصیه‌شده رسمی TanStack Query
// https://tkdodo.eu/blog/effective-react-query-keys

export const bookKeys = {
  // ریشه همه کلیدهای کتاب
  all: ['books'] as const,

  // لیست کتاب‌ها با فیلترهای مختلف
  lists: () => [...bookKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) =>
    [...bookKeys.lists(), filters] as const,

  // کتاب‌های ویژه (Featured)
  featured: () => [...bookKeys.all, 'featured'] as const,

  // جزئیات یک کتاب
  details: () => [...bookKeys.all, 'detail'] as const,
  detail: (id: string) => [...bookKeys.details(), id] as const,
};