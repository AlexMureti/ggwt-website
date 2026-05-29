import { useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from './cn'

/**
 * Magic UI — Shimmer Button
 * A button where a bright shimmer sweeps across on hover.
 */
export function ShimmerButton({ children, className, href, onClick, shimmerColor = 'rgba(255,255,255,0.12)', ...props }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      onClick={onClick}
      className={cn(
        'relative inline-flex overflow-hidden cursor-pointer select-none items-center justify-center',
        'font-mont text-[10.5px] font-extrabold tracking-[3px] uppercase text-white no-underline',
        'px-9 py-4 transition-all duration-300',
        'before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent',
        'hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-in-out',
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </Tag>
  )
}

/**
 * Aceternity UI — Magnetic Button
 * The button body pulls toward the cursor like a magnet.
 */
export function MagneticButton({ children, className, href, strength = 0.35, ...props }) {
  const ref = useRef(null)
  const Tag = href ? motion.a : motion.button

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * strength
    const dy = (e.clientY - cy) * strength
    el.style.transform = `translate(${dx}px, ${dy}px)`
  }

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)'
  }

  return (
    <Tag
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'relative inline-flex overflow-hidden cursor-pointer select-none items-center justify-center',
        'font-mont text-[10.5px] font-extrabold tracking-[3px] uppercase text-white no-underline',
        'px-9 py-4',
        'transition-[box-shadow] duration-300',
        className
      )}
      style={{ transition: 'transform 0.25s cubic-bezier(0.23,1,0.32,1), box-shadow 0.3s' }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </Tag>
  )
}
