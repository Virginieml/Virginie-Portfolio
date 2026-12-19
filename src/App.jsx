import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function ComingSoon() {
  return (
    <section className="px-6 pt-48 pb-24 text-center">
      <h1 className="font-display text-3xl font-bold">Coming soon</h1>
      <p className="mt-3 text-muted">This page is being built.</p>
    </section>
  )
}

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-navy">
      <ScrollToTop />
      <Navbar />
      <main key={location.pathname} className="animate-page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
    </div>
  )
}

export default App