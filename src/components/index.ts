// src/types/index.ts

export interface Book {
  id: string;
  title: string;
  author: string;
  cover?: string;       // اختیاری (ممکن است کتاب عکس نداشته باشد)
  city?: string;        // اختیاری (برای صفحه اصلی)
  condition?: string;   // اختیاری (وضعیت کتاب)
  category?: string;    // اختیاری (دسته بندی)
  owner?: string;       // اختیاری (صاحب کتاب)
  description?: string; // اختیاری (توضیحات)
}