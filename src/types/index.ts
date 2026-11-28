export interface User {
  id: string
  name: string
  email: string
}

export interface Book {
  id: string
  title: string
  author: string
  ownerId: string
  status: 'available' | 'exchanged'
  cover?: string
  city?: string
  rating?: number
  category?: string
}