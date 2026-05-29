import { motion } from 'framer-motion'
import SpotlightCard from '../ui/SpotlightCard'
import BorderBeam    from '../ui/BorderBeam'
import GradientText  from '../ui/GradientText'

const members = [
  {
    name:  'G.N. Muiruri',
    role:  'Minister George',
    badge: 'Founder & Chairman',
    tags:  ['Visionary', 'Worshipper', 'Minister'],
    img:   '/images/WhatsApp Image 2026-01-14 at 17.17.29.jpeg',
    feat:  true,
  },
  {
    name:  'On The Strings',
    role:  'Lead Guitarist',
    badge: 'In The Studio',
    tags:  ['Guitar', 'Keys', 'Production'],
    img:   '/images/WhatsApp Image 2026-01-14 at 17.17.32.jpeg',
  },
  {
    name:  'Pure Worship',
    role:  'Lead Vocalist',
    badge: 'Live Session',
    tags:  ['Vocals', 'Soprano', 'Harmony'],
    img:   '/images/WhatsApp Image 2026-01-14 at 17.17.33.jpeg',
  },
  {
    name:  'Rhythm Section',
    role:  'Percussionist',
    badge: 'Live Session',
    tags:  ['Drums', 'Percussion', 'Groove'],
    img:   '/images/WhatsApp Image 2026-01-14 at 17.17.34.jpeg',
  },
  {
    name:  'Sound & Spirit',
    role:  'Piano / Keys',
    badge: 'Keys Ministry',
    tags:  ['Piano', 'Synth', 'Ministry'],
    img:   '/images/WhatsApp Image 2026-01-14 at 17.17.41.jpeg',
  },
]

function MemberCard({ member, index, featured = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${featured ? 'row-span-2' : ''}`}
      style={{ aspectRatio: featured ? '3/4.6' : '3/4' }}
    >
      <SpotlightCard
        spotColor={featured ? 'rgba(212,160,23,0.18)' : 'rgba(124,58,237,0.15)'}
        className="w-full h-full overflow-hidden group cursor-pointer"
      >
        {/* BorderBeam only on featured */}
        {featured && <BorderBeam colorFrom="#D4A017" colorTo="#7C3AED" duration={10} borderWidth={2} />}

        {/* Photo */}
        <img
          src={member.img}
          alt={member.name}
          className="w-full h-full object-cover object-top absolute inset-0 transition-all duration-700 group-hover:scale-[1.06]"
          style={{ filter: 'contrast(1.07) saturate(.88)' }}
          onMouseEnter={e => { e.currentTarget.style.filter = 'contrast(1.1) saturate(1.05)' }}
          onMouseLeave={e => { e.currentTarget.style.filter = 'contrast(1.07) saturate(.88)' }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 transition-all duration-400 z-[1]"
          style={{ background: 'linear-gradient(180deg,transparent 0%,transparent 40%,rgba(13,8,38,.6) 65%,rgba(4,3,15,.97) 100%)' }} />

        {/* Hover purple tint */}
        <motion.div
          initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{ background: featured ? 'rgba(212,160,23,.06)' : 'rgba(76,29,149,.12)' }}
        />

        {/* Card info */}
        <div className="absolute bottom-0 inset-x-0 p-5 z-[3]">
          <span className="inline-block font-mont text-[7.5px] font-extrabold tracking-[3px] text-gold border border-gold/35 px-2.5 py-1 mb-2.5 uppercase"
            style={{ background: 'rgba(212,160,23,.07)' }}>
            {member.badge}
          </span>
          <h3 className="font-cinzel font-bold text-cream leading-[1.1] mb-1 tracking-[.8px]"
            style={{ fontSize: featured ? '22px' : '17px' }}>
            {member.name}
          </h3>
          <p className="font-mont text-[9px] font-medium text-cream/40 tracking-[2px] uppercase mb-3">{member.role}</p>
          <div className="flex gap-1.5 flex-wrap">
            {member.tags.map(t => (
              <span key={t} className="font-mont text-[7.5px] font-bold text-vivid tracking-[1px] uppercase px-2 py-1"
                style={{ background: 'rgba(124,58,237,.12)', border: '1px solid rgba(124,58,237,.28)' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}

export default function Band() {
  return (
    <section id="band" className="py-24 px-[5%] relative overflow-hidden" style={{ background: '#04030F' }}>

      {/* Glow blob */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse,rgba(76,29,149,.16) 0%,transparent 70%)' }} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-14 max-w-xl mx-auto"
      >
        <div className="section-label justify-center">The Team</div>
        <h2 className="font-cinzel font-bold leading-[.94]" style={{ fontSize: 'clamp(34px,5vw,60px)' }}>
          Meet The <GradientText animate={false}>Ministers</GradientText>
        </h2>
        <p className="font-mont text-[13.5px] text-cream/45 leading-[1.8] font-light mt-4">
          Anointed voices and instruments, surrendered to one purpose.
        </p>
      </motion.div>

      {/* 3-column grid — left, center (featured), right */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-0.5 relative z-[2]">
        <div className="flex flex-col gap-0.5">
          <MemberCard member={members[1]} index={1} />
          <MemberCard member={members[3]} index={3} />
        </div>
        <MemberCard member={members[0]} index={0} featured />
        <div className="flex flex-col gap-0.5">
          <MemberCard member={members[2]} index={2} />
          <MemberCard member={members[4]} index={4} />
        </div>
      </div>
    </section>
  )
}
