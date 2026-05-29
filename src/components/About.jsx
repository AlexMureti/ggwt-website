import { motion } from 'framer-motion'
import BorderBeam from '../ui/BorderBeam'
import { useReveal, fadeLeft, fadeRight } from '../hooks/useReveal'

export default function About() {
  const { ref: imgRef,  controls: imgCtrl  } = useReveal()
  const { ref: textRef, controls: textCtrl } = useReveal()

  return (
    <section id="about" className="relative py-28 px-[5%] overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #07060F 0%, #0C0A1A 55%, #07060F 100%)' }}>

      <div className="max-w-[1200px] mx-auto">

        {/* ── 2-col grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — founder photo */}
          <motion.div
            ref={imgRef}
            initial="hidden"
            animate={imgCtrl}
            variants={fadeLeft}
            className="relative"
          >
            {/* Offset accent frame */}
            <div className="absolute -bottom-5 -right-5 w-full h-full border border-gold/15 pointer-events-none" />

            <div className="relative overflow-hidden">
              <BorderBeam colorFrom="#C49A1E" colorTo="rgba(196,154,30,0.15)" duration={10} borderWidth={1} />
              <img
                src="/images/edc42540-03da-42d3-8008-b78219dd91aa.jpg"
                alt="G.N. Muiruri — Founder, GGWT"
                className="w-full object-cover block transition-transform duration-700 hover:scale-[1.02]"
                style={{ aspectRatio: '4/5', objectPosition: 'top', filter: 'contrast(1.05) saturate(0.9)' }}
              />
              {/* Bottom name tag */}
              <div className="absolute bottom-0 inset-x-0 p-6"
                style={{ background: 'linear-gradient(0deg, rgba(7,6,15,.95) 0%, transparent 100%)' }}>
                <span className="font-mont text-[7.5px] font-bold tracking-[3.5px] text-gold uppercase border border-gold/30 px-3 py-1 mb-3 inline-block"
                  style={{ background: 'rgba(196,154,30,.07)' }}>
                  ✦ Founder &amp; Chairman ✦
                </span>
                <p className="font-cinzel text-[22px] font-bold text-cream tracking-[.5px]">G.N. Muiruri</p>
                <p className="font-mont text-[9px] text-cream/40 tracking-[3px] uppercase mt-1">Minister George</p>
              </div>
            </div>
          </motion.div>

          {/* Right — text */}
          <motion.div
            ref={textRef}
            initial="hidden"
            animate={textCtrl}
            variants={fadeRight}
            className="flex flex-col"
          >
            <div className="section-label">Our Story</div>

            <h2 className="font-cinzel font-bold leading-[.92] mb-8"
              style={{ fontSize: 'clamp(34px, 4.5vw, 58px)' }}>
              Born From A<br />
              <span className="text-gold-gradient">Single Conviction</span>
            </h2>

            <blockquote className="font-cormorant italic text-gold/90 text-[18px] leading-[1.75] border-l-2 border-gold/35 pl-5 mb-7">
              "Not by might, not by power, but by My Spirit." — Zechariah 4:6
            </blockquote>

            <p className="font-mont text-[14px] text-cream/60 leading-[2] font-light mb-5">
              Gospel Graft Worship Team was born from a single conviction:{' '}
              <strong className="text-cream font-semibold">music is a divine language</strong>.
              Founded by G.N. Muiruri in Nairobi, Kenya, GGWT exists to glorify the living God through worship in Spirit and in Truth.
            </p>
            <p className="font-mont text-[14px] text-cream/60 leading-[2] font-light mb-10">
              We are more than a band — we are a movement. A family of musicians, leaders, intercessors, and creatives united by one shared heartbeat.
            </p>

            {/* Pillars — 2×2 clean grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🎸', label: 'Live Worship',    desc: 'Spirit-filled live sets' },
                { icon: '🎹', label: 'Studio Sessions', desc: 'Professional recording' },
                { icon: '🎤', label: 'Vocal Ministry',  desc: 'Anointed voices' },
                { icon: '✝️',  label: 'Word & Prayer',   desc: 'Scripture & intercession' },
              ].map(({ icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3 p-4 border border-white/[0.07] hover:border-gold/25 transition-colors duration-300">
                  <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
                  <div>
                    <p className="font-mont text-[10.5px] font-bold tracking-[.5px] text-cream mb-0.5">{label}</p>
                    <p className="font-mont text-[9.5px] text-cream/35 font-light">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
