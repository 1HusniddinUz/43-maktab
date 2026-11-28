import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Leadership = lazy(() => import('@/pages/Leadership'))
const Teachers = lazy(() => import('@/pages/Teachers'))
const News = lazy(() => import('@/pages/News'))
const NewsDetail = lazy(() => import('@/pages/NewsDetail'))
const Events = lazy(() => import('@/pages/Events'))
const Admission = lazy(() => import('@/pages/Admission'))
const Students = lazy(() => import('@/pages/Students'))
const Parents = lazy(() => import('@/pages/Parents'))
const Infrastructure = lazy(() => import('@/pages/Infrastructure'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const Documents = lazy(() => import('@/pages/Documents'))
const Contact = lazy(() => import('@/pages/Contact'))
const Faq = lazy(() => import('@/pages/Faq'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'maktab-haqida', element: <About /> },
      { path: 'rahbariyat', element: <Leadership /> },
      { path: 'oqituvchilar', element: <Teachers /> },
      { path: 'yangiliklar', element: <News /> },
      { path: 'yangiliklar/:slug', element: <NewsDetail /> },
      { path: 'tadbirlar', element: <Events /> },
      { path: 'qabul', element: <Admission /> },
      { path: 'oquvchilarga', element: <Students /> },
      { path: 'ota-onalarga', element: <Parents /> },
      { path: 'infratuzilma', element: <Infrastructure /> },
      { path: 'galereya', element: <Gallery /> },
      { path: 'hujjatlar', element: <Documents /> },
      { path: 'aloqa', element: <Contact /> },
      { path: 'savollar', element: <Faq /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
