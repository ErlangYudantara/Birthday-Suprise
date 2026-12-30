import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'

// semua alamat memakai satu halaman yang sama
export default function App() {
  return <Routes>
    <Route path="*" element={<MainLayout />} />
  </Routes>
}