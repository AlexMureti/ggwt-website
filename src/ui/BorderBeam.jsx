import { cn } from './cn'

/**
 * Magic UI — Border Beam
 * A beam of light that orbits continuously around the element's border.
 * Usage: <div className="relative"><BorderBeam /><content /></div>
 */
export default function BorderBeam({
  size        = 200,
  duration    = 12,
  delay       = 0,
  colorFrom   = '#C49A1E',
  colorTo     = 'rgba(196,154,30,0.15)',
  borderWidth = 1.5,
  className,
}) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden', className)}
      style={{ '--border-width': `${borderWidth}px` }}
    >
      {/* Static border */}
      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{ border: `${borderWidth}px solid rgba(255,255,255,0.06)` }}
      />
      {/* Animated beam */}
      <div
        className="absolute rounded-[inherit]"
        style={{
          inset: `-${borderWidth}px`,
          background: `conic-gradient(from calc(var(--angle, 0deg) - 30deg), transparent 0deg, transparent 300deg, ${colorFrom} 330deg, ${colorTo} 360deg)`,
          mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
          maskComposite: 'exclude',
          WebkitMask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
          WebkitMaskComposite: 'xor',
          padding: `${borderWidth}px`,
          animation: `border-beam-spin ${duration}s linear ${delay}s infinite`,
        }}
      />
    </div>
  )
}
