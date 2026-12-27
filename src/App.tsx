import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import BirthdayWishes from './pages/BirthdayWishes'
import Memories from './pages/Memories'
import Gifts from './pages/Gifts'
export default function App() {
  return <Routes><Route element={<MainLayout />}>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} />
    <Route path="/wishes" element={<BirthdayWishes />} /><Route path="/memories" element={<Memories />} />
    <Route path="/gifts" element={<Gifts />} /><Route path="*" element={<Navigate to="/" />} />
  </Route></Routes>
}