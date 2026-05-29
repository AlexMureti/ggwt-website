import { useRef, useState, useCallback } from 'react'
import { cn } from './cn'

/**
 * Aceternity / 21st.dev — Spotlight Card
 * A radial gradient follows the cursor inside the card, creating a spotlight.
 */
export default function SpotlightCard({ children, className, spotColor = 'rgba(124,58,237,0.15)', ...props }) {
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 })

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, opacity: 1 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setPos(p => ({ ...p, opacity: 0 }))
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('relative overflow-hidden', className)}
      {...props}
    >
      {/* Spotlight radial */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, ${spotColor}, transparent 40%)`,
        }}
      />
      {children}
    </div>
  )
}
