import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Architecture from './pages/Architecture'
import Residence from './pages/Residence'
import FloorPlans from './pages/FloorPlans'
import Location from './pages/Location'
import Updates from './pages/Updates'
import UpdateDetail from './pages/UpdateDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const titles = {
  '/': 'ÉLAN RESIDENCE｜A New Perspective on Living',
  '/architecture': '建築設計｜ÉLAN RESIDENCE',
  '/residence': '住宅空間｜ÉLAN RESIDENCE',
  '/floor-plans': '格局介紹｜ÉLAN RESIDENCE',
  '/location': '地段介紹｜ÉLAN RESIDENCE',
  '/updates': '建案消息｜ÉLAN RESIDENCE',
  '/contact': '預約賞屋｜ÉLAN RESIDENCE',
}

function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (titles[location.pathname]) document.title = titles[location.pathname]
  }, [location.pathname])

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/architecture" element={<Page><Architecture /></Page>} />
          <Route path="/residence" element={<Page><Residence /></Page>} />
          <Route path="/floor-plans" element={<Page><FloorPlans /></Page>} />
          <Route path="/location" element={<Page><Location /></Page>} />
          <Route path="/updates" element={<Page><Updates /></Page>} />
          <Route path="/updates/:id" element={<Page><UpdateDetail /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
