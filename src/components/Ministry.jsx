import { motion } from 'framer-motion'
import BorderBeam from '../ui/BorderBeam'
import SpotlightCard from '../ui/SpotlightCard'

const departments = [
  {
    icon: '🎵',
    name: 'GGWT Music',
    desc: 'Our live band and musicians — the sound of GGWT. Available for worship services, events, and studio productions.',
  },
  {
    icon: '👑',
    name: 'GGWT Leaders',
    desc: 'The leadership department — vision-bearers who guide the community with wisdom and spiritual authority.',
  },
  {
    icon: '🙏',
    name: "Men's Corner",
    desc: "Brotherhood in worship. Men of purpose who stand as pillars of intercession and musical ministry.",
  },
  {
    icon: '🕊️',
    name: 'Women of Virtue',
    desc: 'Grace and strength. The women of GGWT — voices of power, hearts of worship, anchors of community.',
  },
  {
    icon: '🎬',
    name: 'GGWT Media',
    desc: "Photographers, videographers and creatives — capturing every moment of God's glory.",
  },
]

export default function Ministry() {
  return (
    <section id="ministry" className="py-28 px-[5%] relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #07060F 0%, #0C0A1A 50%, #07060F 100%)' }}>

      <div className="max-w-[1320px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl mb-16"
        >
          <div className="section-label">Departments</div>
          <h2 className="font-cinzel font-bold leading-[.92] mb-4"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}>
            Five Departments,<br />
            <span className="text-gold-gradient">One Purpose</span>
          </h2>
          <p className="font-mont text-[14px] text-cream/45 leading-[1.85] font-light">
            Gospel Graft is more than a band — it is a movement. Five distinct departments, one shared purpose: Glorify God.
          </p>
        </motion.div>

        {/* Department grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[1px] bg-white/[0.04]">
          {departments.map(({ icon, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard
                spotColor="rgba(196,154,30,0.08)"
                className="relative h-full p-7 flex flex-col gap-5 group cursor-default"
                style={{ background: '#07060F' }}
              >
                {/* Only the featured (first) card gets a border beam */}
                {i === 0 && (
                  <BorderBeam colorFrom="#C49A1E" colorTo="rgba(196,154,30,0.2)" duration={12} borderWidth={1} />
                )}

                {/* Icon */}
                <motion.span
                  whileHover={{ scale: 1.18, y: -3 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  className="text-2xl w-fit"
                >
                  {icon}
                </motion.span>

                {/* Name + desc */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-cinzel font-bold text-[11.5px] tracking-[1.5px] text-cream uppercase leading-tight">
                    {name}
                  </h3>
                  <p className="font-mont text-[11px] text-cream/40 leading-[1.75] font-light">{desc}</p>
                </div>

                {/* Bottom gold line — slides in on hover */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 inset-x-0 h-[1.5px] origin-left bg-gold/60"
                />
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
