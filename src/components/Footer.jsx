import { motion } from 'framer-motion'

const navLinks = [
  { label: 'About GGWT', href: '#about'    },
  { label: 'Ministry',   href: '#ministry' },
  { label: 'Gallery',    href: '#gallery'  },
  { label: 'Book Us',    href: '#bookings' },
]
const deptLinks = [
  'GGWT Music', 'GGWT Leaders', "Men's Corner", 'Women of Virtue', 'GGWT Media',
]
const socials = [
  { icon: '📷', label: 'Instagram' },
  { icon: '▶️', label: 'YouTube'   },
  { icon: '👥', label: 'Facebook'  },
  { icon: '💬', label: 'WhatsApp'  },
  { icon: '🎵', label: 'TikTok'    },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20 pb-8 px-[5%]"
      style={{ background: 'linear-gradient(180deg, #07060F 0%, #0C0A1A 100%)' }}>

      {/* Top rule */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(196,154,30,.25), transparent)' }} />

      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#hero" className="flex items-center gap-3 no-underline mb-5">
              <img src="/images/ggwt_logo.png" alt="GGWT" className="w-10 h-10 object-contain" />
              <div>
                <div className="font-cinzel text-[13px] font-bold text-cream tracking-[3px]">GGWT</div>
                <div className="font-mont text-[7.5px] font-semibold text-gold tracking-[4px] uppercase mt-0.5">Gospel Graft</div>
              </div>
            </a>
            <p className="font-cormorant italic text-cream/45 text-[15px] leading-[1.7] mb-4">
              "Not by might, not by power,<br />but by My Spirit."
            </p>
            <p className="font-mont text-[9px] text-cream/25 tracking-[2px] uppercase">— Zechariah 4:6</p>

            {/* Socials */}
            <div className="flex gap-2 mt-6">
              {socials.map(({ icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  title={label}
                  whileHover={{ y: -2, borderColor: 'rgba(196,154,30,.4)' }}
                  className="w-9 h-9 flex items-center justify-center border border-cream/[.08] text-base transition-all duration-200 no-underline"
                  style={{ background: 'rgba(237,232,255,.03)' }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-cinzel text-[10px] font-bold tracking-[4px] text-gold uppercase mb-5">Navigate</h4>
            <ul className="space-y-3 list-none">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}
                    className="font-mont text-[12px] text-cream/45 hover:text-cream transition-colors duration-200 no-underline tracking-[.5px]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-cinzel text-[10px] font-bold tracking-[4px] text-gold uppercase mb-5">Departments</h4>
            <ul className="space-y-3 list-none">
              {deptLinks.map(d => (
                <li key={d}>
                  <a href="#ministry"
                    className="font-mont text-[12px] text-cream/45 hover:text-cream transition-colors duration-200 no-underline tracking-[.5px]">
                    {d}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-cinzel text-[10px] font-bold tracking-[4px] text-gold uppercase mb-5">Contact</h4>
            <div className="space-y-4">
              {[
                { icon: '📍', text: 'Nairobi, Kenya' },
                { icon: '📱', text: 'Available on WhatsApp' },
                { icon: '✉️', text: 'gospelgraft@gmail.com' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 font-mont text-[12px] text-cream/45">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/[.05] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mont text-[10px] text-cream/20 tracking-[2px]">
            © 2025 Gospel Graft Worship Team · All Rights Reserved
          </span>
          <span className="font-cormorant italic text-[12px] text-cream/25">
            Zechariah 4:6 — "Not by might, not by power, but by My Spirit"
          </span>
          <span className="font-mont text-[9px] text-cream/15 tracking-[1px]">
            Built with excellence · G.N. Muiruri
          </span>
        </div>
      </div>
    </footer>
  )
}
