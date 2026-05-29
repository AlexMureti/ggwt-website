/**
 * 21st.dev — Dot Grid Background
 * A retro radial dot-grid that fades to transparent at edges.
 */
export default function DotGrid({ className = '', dotColor = 'rgba(124,58,237,0.35)', size = 24 }) {
  const svgStr = encodeURIComponent(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${size / 2}" r="1" fill="${dotColor}"/></svg>`
  )
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
      style={{
        backgroundImage: `url("data:image/svg+xml,${svgStr}")`,
        backgroundSize: `${size}px ${size}px`,
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
      }}
    />
  )
}
