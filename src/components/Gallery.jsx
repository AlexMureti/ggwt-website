import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGallery } from '../hooks/useGallery'

const fade = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }
const box  = {
  hidden:  { opacity: 0, scale: 0.92, y: 16 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, scale: 0.95, y: 8,  transition: { duration: 0.22 } },
}

export default function Gallery() {
  const [light, setLight] = useState(null)
  const [idx,   setIdx]   = useState(0)
  const { photos } = useGallery()

  const open = (src, i) => { setLight(src); setIdx(i) }
  const prev = (e) => { e.stopPropagation(); const i = (idx - 1 + photos.length) % photos.length; setLight(photos[i].src); setIdx(i) }
  const next = (e) => { e.stopPropagation(); const i = (idx + 1) % photos.length; setLight(photos[i].src); setIdx(i) }

  return (
    <section id="gallery" className="py-24 px-[5%]" style={{ background: '#07060F' }}>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="section-label justify-center">Moments</div>
        <h2 className="font-cinzel font-bold leading-[.94]" style={{ fontSize: 'clamp(34px, 5vw, 60px)' }}>
          God's Glory{' '}
          <span className="text-gold-gradient">In Motion</span>
        </h2>
        <p className="font-mont text-[12px] text-cream/30 mt-3 tracking-[1px]">Click any photo to view full size</p>
      </motion.div>

      {/* Masonry grid */}
      <div className="max-w-[1320px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-[2px] auto-rows-[260px]">
        {photos.map((p, i) => (
          <motion.div
            key={p.src}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}
            className={`relative overflow-hidden cursor-pointer group ${p.span}`}
            onClick={() => open(p.src, i)}
          >
            <img
              src={p.src}
              alt={p.caption || 'GGWT moment'}
              className="w-full h-full object-cover block transition-transform duration-700 group-hover:scale-[1.06]"
              style={{ filter: 'contrast(1.04) saturate(0.85)' }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-400 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mont text-[8px] tracking-[4px] text-cream/70 uppercase">
                View
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {light && (
          <motion.div
            key="backdrop"
            variants={fade} initial="hidden" animate="visible" exit="hidden"
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-14"
            style={{ background: 'rgba(7,6,15,.97)', backdropFilter: 'blur(14px)' }}
            onClick={() => setLight(null)}
          >
            <motion.div
              key={light}
              variants={box} initial="hidden" animate="visible" exit="exit"
              className="relative"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={light}
                alt="Gallery"
                className="max-w-full max-h-[85vh] object-contain"
                style={{ boxShadow: '0 0 80px rgba(196,154,30,.12)' }}
              />
              {photos[idx]?.caption && (
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-mont text-[9px] tracking-[3px] text-cream/35 uppercase whitespace-nowrap">
                  {photos[idx].caption}
                </div>
              )}
              {!photos[idx]?.caption && (
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-mont text-[9px] tracking-[3px] text-cream/25 uppercase">
                  {idx + 1} / {photos.length}
                </div>
              )}
            </motion.div>

            <button onClick={prev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-cream/12 flex items-center justify-center text-cream/40 hover:text-cream hover:border-cream/35 transition-all duration-200 text-2xl leading-none">
              ‹
            </button>
            <button onClick={next}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-cream/12 flex items-center justify-center text-cream/40 hover:text-cream hover:border-cream/35 transition-all duration-200 text-2xl leading-none">
              ›
            </button>
            <button onClick={() => setLight(null)}
              className="absolute top-5 right-5 w-9 h-9 border border-cream/12 flex items-center justify-center text-cream/40 hover:text-cream hover:border-cream/35 transition-all duration-200 text-sm">
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
