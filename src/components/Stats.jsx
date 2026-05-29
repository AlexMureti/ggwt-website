import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { target: 50,  suffix: '+', label: 'Events Served'       },
  { target: 5,   suffix: '',  label: 'Ministry Departments' },
  { target: 3,   suffix: '',  label: 'Instruments Led'      },
  { target: 1,   suffix: '',  label: 'Mission: Glorify God' },
]

function Counter({ target, suffix }) {
  const [val, setVal] = useState(0)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / 40)
    const id = setInterval(() => {
      start += step
      if (start >= target) { setVal(target); clearInterval(id) }
      else setVal(start)
    }, 40)
    return () => clearInterval(id)
  }, [inView, target])

  return (
    <span ref={ref} className="font-cinzel font-black text-gold-gradient"
      style={{ fontSize: 'clamp(36px, 5vw, 52px)', lineHeight: 1 }}>
      {val}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <div className="py-14 px-[5%] border-y border-gold/10"
      style={{ background: '#0C0A1A' }}>
      <div className="max-w-[900px] mx-auto grid grid-cols-2 md:grid-cols-4">
        {stats.map(({ target, suffix, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center px-5 py-4 relative"
          >
            {i > 0 && (
              <div className="absolute left-0 top-[18%] bottom-[18%] w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
            )}
            <Counter target={target} suffix={suffix} />
            <p className="font-mont text-[9px] font-bold tracking-[3px] text-cream/40 uppercase mt-2">{label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
