import { cn } from './cn'

export default function GradientText({ children, className, as: Tag = 'span', animate = true }) {
  return (
    <Tag
      className={cn(
        animate && 'bg-[length:200%_auto] animate-gradient-shift',
        'bg-clip-text text-transparent',
        className
      )}
      style={{
        backgroundImage: 'linear-gradient(90deg, #E0BB5A 0%, #C49A1E 40%, #A07A10 60%, #C49A1E 80%, #E0BB5A 100%)',
      }}
    >
      {children}
    </Tag>
  )
}
