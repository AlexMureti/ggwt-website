import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ShimmerButton, MagneticButton } from '../ui/ShimmerButton'

/**
 * 6 images — all seen, all intentional:
 * Slide 0: George (edc42540) — black leather jacket, grey hair, treble clef. pos 50% 0% = face always shows.
 * Slide 1: Promo shot (7c078e6d) — George + guitarist, animated music notes, stage lights.
 * Slide 2: Live outdoor worship (17.17.43) — band + congregation, real ministry moment.
 * Slide 3: B&W guitarist close-up (17.17.57) — cinematic, dramatic.
 * Slide 4: Joyful guitarist (17.17.59 (1)) — big smile, dark blue polo, worship joy.
 * Slide 5: Nord keyboard overhead (17.17.53) — professional gear, editorial.
 */
const SLIDES = [
  {
    src: '/images/edc42540-03da-42d3-8008-b78219dd91aa.jpg',
    pos: '50% 0%',        // top-anchored — face always visible
  },
  {
    src: '/images/7c078e6d-5230-4a1a-a586-4b2b428eece4 (1) (1).jpg',
    pos: 'center 25%',
  },
  {
    src: '/images/WhatsApp Image 2026-01-14 at 17.17.43.jpeg',
    pos: 'center 35%',
  },
  {
    src: '/images/WhatsApp Image 2026-01-14 at 17.17.57.jpeg',
    pos: 'center 10%',
  },
  {
    src: '/images/WhatsApp Image 2026-01-14 at 17.17.59 (1).jpeg',
    pos: 'center 20%',
  },
  {
    src: '/images/WhatsApp Image 2026-01-14 at 17.17.53.jpeg',
    pos: 'center center',
  },
]

const SLIDE_MS  = 5000   // time per slide
const FADE_S    = 1.4    // crossfade seconds
const KENBURNS  = SLIDE_MS / 1000 + FADE_S + 1  // Ken Burns over full slide lifetime

export default function Hero() {
  const heroRef = useRef(null)
  const [cur, setCur] = useState(0)

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1],   ['0%', '12%'])
  const fade  = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => setCur(c => (c + 1) % SLIDES.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center"
    >
      {/* ── Ambient musical note decorations ── */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden select-none">
        {[
          { char: '𝄞', top: '8%',  left: '4%',   size: 110, opacity: 0.035, rot: -18 },
          { char: '♬', top: '14%', right: '5%',  size: 80,  opacity: 0.028, rot: 12  },
          { char: '♫', top: '60%', left: '3%',   size: 60,  opacity: 0.025, rot: -8  },
          { char: '♩', top: '72%', right: '6%',  size: 50,  opacity: 0.030, rot: 15  },
          { char: '𝄢', top: '38%', left: '91%',  size: 70,  opacity: 0.022, rot: 5   },
          { char: '♪', top: '48%', left: '7%',   size: 44,  opacity: 0.024, rot: -20 },
        ].map(({ char, top, left, right, size, opacity, rot }, i) => (
          <motion.span
            key={i}
            className="absolute font-bold text-gold"
            style={{ top, left, right, fontSize: size, opacity, rotate: rot, lineHeight: 1 }}
            animate={{ y: [0, -12, 0], rotate: [rot, rot + 4, rot] }}
            transition={{ duration: 6 + i * 1.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.9 }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* ── Slideshow images — all mounted, opacity-toggled for crossfade ── */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((slide, i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === cur ? 1 : 0 }}
            transition={{ duration: FADE_S, ease: 'easeInOut' }}
            style={{ zIndex: i === cur ? 2 : 1 }}
          >
            {/* Ken Burns: each slide gets fresh scale when it becomes active */}
            <motion.div
              key={`kb-${i}-${cur === i}`}
              className="absolute inset-0 bg-cover bg-no-repeat"
              initial={{ scale: 1.0 }}
              animate={{ scale: 1.09 }}
              transition={{ duration: KENBURNS, ease: 'linear' }}
              style={{
                backgroundImage:    `url('${slide.src}')`,
                backgroundPosition: slide.pos,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* ── Single dark overlay — bottom heavy so text reads clean ── */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background: [
            'linear-gradient(180deg,',
            '  rgba(7,6,15,.65)  0%,',
            '  rgba(7,6,15,.15) 35%,',
            '  rgba(7,6,15,.55) 68%,',
            '  rgba(7,6,15,.97) 100%)',
          ].join(''),
        }}
      />

      {/* ── Content — static over all slides ── */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-[5] text-center max-w-5xl px-6 mx-auto"
      >
        {/* Location eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-mont text-[9px] font-bold tracking-[6px] text-gold/75 uppercase mb-7"
        >
          Nairobi, Kenya &nbsp;·&nbsp; Est. 2024
        </motion.p>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-7"
        >
          <img
            src="/images/ggwt_logo.png"
            alt="GGWT"
            className="w-[68px] h-[68px] object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Main title */}
        <h1
          className="font-cinzel font-black leading-[0.88] tracking-[2px] mb-5"
          style={{ fontSize: 'clamp(48px, 10vw, 118px)' }}
        >
          {[
            { text: 'GOSPEL',       delay: 0.55 },
            { text: 'GRAFT',        delay: 0.65 },
            { text: 'WORSHIP TEAM', delay: 0.75, gold: true },
          ].map(({ text, delay, gold }) => (
            <motion.span
              key={text}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className={`block ${gold ? 'text-gold' : 'text-cream'}`}
              style={gold ? { textShadow: '0 0 60px rgba(196,154,30,.35)' } : {}}
            >
              {text}
            </motion.span>
          ))}
        </h1>

        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 justify-center mb-6"
        >
          <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/35" />
          <div className="w-[5px] h-[5px] rotate-45 bg-gold opacity-55" />
          <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/35" />
        </motion.div>

        {/* Scripture */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="font-cormorant italic text-cream/48 mb-9"
          style={{ fontSize: 'clamp(14px, 1.8vw, 20px)', lineHeight: 1.7 }}
        >
          "Where the Spirit of the Lord is, there is freedom." — 2 Cor 3:17
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <ShimmerButton
            href="#bookings"
            style={{ background: 'rgba(196,154,30,0.14)', border: '1px solid rgba(196,154,30,0.5)' }}
          >
            Book For Your Event
          </ShimmerButton>
          <MagneticButton
            href="#about"
            className="border border-cream/20 hover:border-cream/45"
          >
            Discover Our Story
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* ── Slide progress indicators ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[6] flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCur(i)}
            aria-label={`Slide ${i + 1}`}
            className="relative overflow-hidden transition-all duration-500 rounded-full"
            style={{
              height: 2,
              width: i === cur ? 30 : 10,
              background: i === cur
                ? 'rgba(196,154,30,0.3)'
                : 'rgba(237,232,255,0.15)',
            }}
          >
            {i === cur && (
              <motion.div
                key={cur}
                className="absolute inset-0 origin-left rounded-full"
                style={{ background: '#C49A1E' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ── Scroll hint (bottom-right, subtle) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-9 right-8 z-[6] flex flex-col items-center gap-2"
      >
        <span className="font-mont text-[7px] tracking-[4px] text-cream/20 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[14px] h-[14px] border-r border-b border-gold/22 rotate-45"
        />
      </motion.div>

      {/* ── Soundwave bar (decorative) ── */}
      <div className="absolute bottom-0 inset-x-0 h-10 z-[4] flex items-end justify-center gap-[2px] pointer-events-none opacity-[0.06]">
        {Array.from({ length: 52 }, (_, i) => {
          const mn = 3 + Math.random() * 5
          const mx = 10 + Math.random() * 22
          return (
            <div
              key={i}
              className="w-[2px] rounded-t-sm flex-shrink-0 bg-gold"
              style={{
                animation: `wave ${0.55 + Math.random() * 0.95}s ease-in-out ${Math.random() * 0.9}s infinite alternate`,
                '--mn': `${mn}px`,
                '--mx': `${mx}px`,
              }}
            />
          )
        })}
      </div>
    </section>
  )
}
