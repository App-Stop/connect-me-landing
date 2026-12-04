import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import DeleteAccount from './pages/DeleteAccount'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import ChildSafety from './pages/ChildSafety'

/** Every page except Home starts at the top (Home handles its own #hash scrolling). */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
        {/* /privacy and /terms are the URLs the mobile app already links to */}
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/child-safety" element={<ChildSafety />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
