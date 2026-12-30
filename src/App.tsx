import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import Category from '@/pages/Category'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import Product from '@/pages/Product'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipamentos/:category" element={<Category />} />
        <Route path="/equipamentos/:category/:product" element={<Product />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
