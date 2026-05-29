import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let v = 0
    const id = setInterval(() => {
      v += Math.random() * 18
      if (v >= 100) { v = 100; clearInterval(id); setTimeout(() => setVisible(false), 500) }
      setPct(Math.min(Math.round(v), 100))
    }, 80)
    return () => clearInterval(id)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#07060F' }}
        >
          <motion.img
            src="/images/ggwt_logo.png"
            alt="GGWT"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-20 h-20 object-contain mb-8"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-cinzel text-xs tracking-[8px] text-gold uppercase mb-10"
          >
            Gospel Graft
          </motion.p>
          <div className="w-48 h-px bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{ background: '#C49A1E', width: pct + '%', transition: 'width 0.1s linear' }}
            />
          </div>
          <p className="mt-4 font-mont text-[10px] tracking-[4px] text-white/20">{pct}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
