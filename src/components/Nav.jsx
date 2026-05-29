import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About',    href: '#about'    },
  { label: 'Ministry', href: '#ministry' },
  { label: 'Gallery',  href: '#gallery'  },
]

const SECTIONS = ['hero', 'about', 'ministry', 'gallery', 'bookings']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('hero')
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      for (const id of [...SECTIONS].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-[1000] flex items-center justify-between h-[68px] px-[5%] transition-all duration-500 ${
          scrolled
            ? 'bg-[rgba(7,6,15,.90)] backdrop-blur-[20px] border-b border-white/[.05]'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 no-underline group">
          <img
            src="/images/ggwt_logo.png"
            alt="GGWT"
            className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-cinzel text-[13px] font-bold text-cream tracking-[3px]">GGWT</span>
            <span className="font-mont text-[7px] font-semibold text-gold tracking-[4px] uppercase mt-[3px]">Gospel Graft</span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {links.map(({ label, href }) => {
            const id = href.replace('#', '')
            const isActive = active === id
            return (
              <li key={label} className="relative">
                <a
                  href={href}
                  className="relative font-mont text-[10px] font-bold tracking-[2.5px] uppercase no-underline transition-colors duration-200 px-3 py-2 block hover:text-cream"
                  style={{ color: isActive ? '#EDE8FF' : 'rgba(237,232,255,.42)' }}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 inset-x-3 h-px bg-gold/60"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                </a>
              </li>
            )
          })}

          <li className="ml-3">
            <motion.a
              href="#bookings"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="font-mont text-[10px] font-extrabold tracking-[3px] uppercase text-ink no-underline px-5 py-2.5 block bg-gold hover:bg-gold/90 transition-colors duration-200"
            >
              Book Us
            </motion.a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="block w-5 h-[1px] bg-cream origin-center" />
          <motion.span animate={open ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }} className="block w-5 h-[1px] bg-cream" />
          <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="block w-5 h-[1px] bg-cream origin-center" />
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[68px] inset-x-0 z-[999] flex flex-col p-6 gap-2"
            style={{
              background: 'rgba(7,6,15,.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(237,232,255,.06)',
            }}
          >
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="font-mont text-[11px] font-bold tracking-[3px] uppercase text-cream/55 hover:text-cream no-underline py-3 transition-colors border-b border-white/[.05]"
              >
                {label}
              </a>
            ))}
            <a
              href="#bookings"
              onClick={() => setOpen(false)}
              className="font-mont text-[11px] font-extrabold tracking-[3px] uppercase text-ink no-underline px-5 py-3 text-center mt-2 bg-gold"
            >
              Book Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
