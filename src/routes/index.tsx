import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from '../components/layouts/MainLayout' // مسیر نسبی
import HomePage from '../pages/HomePage' // مسیر نسبی

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}