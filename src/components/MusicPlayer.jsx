import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TRACKS = [
  { title: 'Sunday Scroll',        src: '/Music/sunday-scroll.mp3' },
  { title: 'Sunday Scroll Vol. 2', src: '/Music/sunday-scroll-2.mp3' },
]

const CHARS = ['♩','♪','♫','♬','𝄞','♩','♪','♫','♬','𝄢']
let _uid = 0

function mkNote() {
  const nearPlayer = Math.random() < 0.55
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440
  return {
    id:       _uid++,
    char:     CHARS[Math.floor(Math.random() * CHARS.length)],
    left:     nearPlayer ? 16 + Math.random() * 260 : 300 + Math.random() * (vw - 320),
    bottom:   nearPlayer ? 82 + Math.random() * 28  : Math.random() * 60,
    size:     nearPlayer ? 10 + Math.random() * 13  : 8 + Math.random() * 10,
    color:    Math.random() > 0.42
                ? '#C49A1E'
                : `rgba(237,232,255,${(0.25 + Math.random() * 0.35).toFixed(2)})`,
    opacity:  0.5 + Math.random() * 0.45,
    duration: 2.6 + Math.random() * 2.4,
    rise:     100 + Math.random() * 160,
    drift:    (Math.random() - 0.5) * 44,
    spin:     (Math.random() - 0.5) * 34,
  }
}

export default function MusicPlayer() {
  const audioRef           = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted,   setMuted]   = useState(false)
  const [track,   setTrack]   = useState(0)
  const [notes,   setNotes]   = useState([])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.6
    audio.play().then(() => setPlaying(true)).catch(console.error)
  }, [])

  // ── Spawn notes while playing ──────────────────────────────────────
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setNotes(n => [...n.slice(-22), mkNote()]), 340)
    return () => clearInterval(id)
  }, [playing])

  const removeNote = useCallback(id => setNotes(n => n.filter(x => x.id !== id)), [])

  // ── Swap track ─────────────────────────────────────────────────────
  const handleEnded = () => setTrack(t => (t + 1) % TRACKS.length)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.src = TRACKS[track].src
    if (playing) a.play()
  }, [track]) // eslint-disable-line

  // ── Manual controls ────────────────────────────────────────────────
  const toggle = () => {
    const a = audioRef.current
    if (playing) { a.pause(); setPlaying(false) }
    else         { a.play();  setPlaying(true)  }
  }

  const toggleMute = () => {
    audioRef.current.muted = !audioRef.current.muted
    setMuted(m => !m)
  }

  const nextTrack = () => setTrack(t => (t + 1) % TRACKS.length)

  return (
    <>
      {/* ── Floating musical notes (fixed, rise from bottom) ── */}
      <AnimatePresence>
        {notes.map(n => (
          <motion.span
            key={n.id}
            className="pointer-events-none select-none"
            initial={{ opacity: n.opacity, y: 0, rotate: 0, x: 0 }}
            animate={{ opacity: 0, y: -n.rise, x: n.drift, rotate: n.spin }}
            exit={{ opacity: 0 }}
            transition={{ duration: n.duration, ease: [0.2, 0, 0.8, 1] }}
            onAnimationComplete={() => removeNote(n.id)}
            style={{
              position:   'fixed',
              bottom:     n.bottom,
              left:       n.left,
              fontSize:   n.size,
              color:      n.color,
              fontWeight: 700,
              zIndex:     99,
              lineHeight: 1,
              textShadow: n.color === '#C49A1E' ? '0 0 8px rgba(196,154,30,0.5)' : 'none',
            }}
          >
            {n.char}
          </motion.span>
        ))}
      </AnimatePresence>

      {/* ── Player card ── */}
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-6 left-6 z-[100]"
      >
        <div
          className="relative flex items-center gap-3 pl-3 pr-4 py-[10px] rounded-full backdrop-blur-xl"
          style={{
            background:  'rgba(12,10,26,0.92)',
            border:      `1px solid ${playing && !muted ? 'rgba(196,154,30,0.42)' : 'rgba(196,154,30,0.18)'}`,
            boxShadow:   playing && !muted
              ? '0 0 28px rgba(196,154,30,0.13), inset 0 1px 0 rgba(255,255,255,0.03)'
              : 'inset 0 1px 0 rgba(255,255,255,0.03)',
            transition:  'border-color .45s, box-shadow .45s',
          }}
        >
          {/* Pulse ring */}
          {playing && !muted && (
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
              animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ border: '1px solid rgba(196,154,30,0.28)' }}
            />
          )}

          {/* Decorative note */}
          <span className="text-gold/50 flex-shrink-0 select-none" style={{ fontSize: 13, lineHeight: 1 }}>♫</span>

          {/* Play / Pause */}
          <button
            onClick={toggle}
            className="w-[30px] h-[30px] flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: playing ? '#C49A1E' : 'rgba(196,154,30,0.12)',
              color:      playing ? '#07060F' : '#C49A1E',
              boxShadow:  playing ? '0 0 12px rgba(196,154,30,0.35)' : 'none',
            }}
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? (
              <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor">
                <rect x="0" y="0" width="2.8" height="10" rx="0.8" />
                <rect x="5.2" y="0" width="2.8" height="10" rx="0.8" />
              </svg>
            ) : (
              <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor">
                <path d="M0.5 0.5 L7.5 5 L0.5 9.5 Z" />
              </svg>
            )}
          </button>

          {/* Track info */}
          <div className="flex flex-col leading-tight" style={{ minWidth: 96 }}>
            <span className="font-mont text-[6px] text-gold/45 tracking-[2.5px] uppercase">Now Playing</span>
            <span className="font-mont text-[9.5px] text-cream font-semibold truncate" style={{ maxWidth: 108 }}>
              {TRACKS[track].title}
            </span>
          </div>

          {/* Waveform bars */}
          <div className="flex items-end gap-[2px]" style={{ height: 14 }}>
            {[0.55, 1, 0.62, 0.88, 0.44, 0.76, 1, 0.58, 0.72, 0.4].map((h, i) => (
              <motion.div
                key={i}
                style={{ width: 2, height: 14, borderRadius: 1, background: '#C49A1E', transformOrigin: 'bottom' }}
                animate={playing && !muted
                  ? { scaleY: [h, 1, h * 0.3, 0.88, h], opacity: [0.85, 1, 0.6, 0.9, 0.85] }
                  : { scaleY: 0.1, opacity: 0.18 }
                }
                transition={{ duration: 0.5 + i * 0.07, repeat: Infinity, ease: 'easeInOut', delay: i * 0.055 }}
              />
            ))}
          </div>

          {/* Next */}
          <button onClick={nextTrack} className="flex-shrink-0 text-gold/35 hover:text-gold/70 transition-colors duration-200" aria-label="Next track">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5.7 4.8 L17.7 12 L5.7 19.2 Z" />
              <rect x="18" y="4" width="3" height="16" rx="1" />
            </svg>
          </button>

          {/* Mute */}
          <button onClick={toggleMute} className="flex-shrink-0 text-gold/35 hover:text-gold/70 transition-colors duration-200" aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M11 5 L6 9 H2 v6 h4 l5 4 Z" />
                <line x1="22" y1="9" x2="16" y2="15" /><line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M11 5 L6 9 H2 v6 h4 l5 4 Z" />
                <path d="M15.5 8.5 a5 5 0 0 1 0 7" />
              </svg>
            )}
          </button>
        </div>
      </motion.div>

      <audio ref={audioRef} src={TRACKS[0].src} onEnded={handleEnded} preload="auto" autoPlay loop={false} />
    </>
  )
}
