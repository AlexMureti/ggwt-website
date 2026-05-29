import { useEffect, useRef } from 'react'

/**
 * Aceternity UI — Background Beams
 * Diagonal animated SVG beams radiating from a focal point.
 */
export default function BackgroundBeams({ className = '' }) {
  const paths = [
    'M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875',
    'M-373 -197C-373 -197 -305 208 159 335C623 462 691 867 691 867',
    'M-366 -205C-366 -205 -298 200 166 327C630 454 698 859 698 859',
    'M-359 -213C-359 -213 -291 192 173 319C637 446 705 851 705 851',
    'M-352 -221C-352 -221 -284 184 180 311C644 438 712 843 712 843',
    'M-345 -229C-345 -229 -277 176 187 303C651 430 719 835 719 835',
    'M-338 -237C-338 -237 -270 168 194 295C658 422 726 827 726 827',
    'M-331 -245C-331 -245 -263 160 201 287C665 414 733 819 733 819',
    'M-290 -201C-290 -201 -222 204 242 331C706 458 774 863 774 863',
    'M-283 -209C-283 -209 -215 196 249 323C713 450 781 855 781 855',
    'M-276 -217C-276 -217 -208 188 256 315C720 442 788 847 788 847',
    'M-222 -265C-222 -265 -154 140 310 267C774 394 842 799 842 799',
  ]

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <svg
        className="absolute w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 696 316"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          {paths.map((_, i) => (
            <linearGradient key={i} id={`beam-grad-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="32.5%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="100%" stopColor="#D4A017"  stopOpacity="0.6" />
            </linearGradient>
          ))}
        </defs>
        {paths.map((d, i) => (
          <g key={i}>
            {/* Base dim stroke */}
            <path d={d} stroke="#7C3AED" strokeOpacity="0.04" strokeWidth="0.5" />
            {/* Animated bright beam */}
            <path
              d={d}
              stroke={`url(#beam-grad-${i})`}
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{
                strokeDasharray: 800,
                strokeDashoffset: 800,
                animation: `beam-draw ${3 + i * 0.3}s cubic-bezier(0.4,0,0.2,1) ${i * 0.18}s infinite`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
