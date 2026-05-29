import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav         from './components/Nav'
import Hero        from './components/Hero'
import Marquee     from './components/Marquee'
import About       from './components/About'
import Stats       from './components/Stats'
import Ministry    from './components/Ministry'
import Gallery     from './components/Gallery'
import Bookings    from './components/Bookings'
import Footer      from './components/Footer'
import Cursor      from './components/Cursor'
import Loader      from './components/Loader'
import MusicPlayer from './components/MusicPlayer'
import AdminPage   from './pages/AdminPage'

function MainSite() {
  return (
    <>
      <Cursor />
      <Loader />
      <MusicPlayer />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Ministry />
        <Gallery />
        <Bookings />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/*"    element={<MainSite />} />
      </Routes>
    </BrowserRouter>
  )
}
