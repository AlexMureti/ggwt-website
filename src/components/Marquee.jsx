const items = [
  '✦ Gospel Graft Worship Team',
  '✦ Nairobi, Kenya',
  '✦ Est. 2024',
  '✦ Spirit & Truth',
  '✦ Live Worship',
  '✦ Vocal Ministry',
  '✦ Studio Sessions',
  '✦ GGWT Music',
  '✦ GGWT Leaders',
  "✦ Men's Corner",
  '✦ Women of Virtue',
  '✦ GGWT Media',
  '✦ Zechariah 4:6',
  '✦ Glorify God',
]

const Track = () => (
  <div className="flex whitespace-nowrap items-center">
    {[...items, ...items].map((item, i) => (
      <span key={i} className="font-cinzel text-[10.5px] tracking-[4px] text-gold/70 uppercase px-8 flex-shrink-0">
        {item}
      </span>
    ))}
  </div>
)

export default function Marquee() {
  return (
    <div className="relative overflow-hidden py-[18px] border-y border-gold/12"
      style={{ background: '#0C0A1A' }}>
      <div className="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #0C0A1A, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(270deg, #0C0A1A, transparent)' }} />
      <div className="marquee-track flex">
        <Track />
      </div>
    </div>
  )
}
