import { cn } from '@/lib/utils'

export function GoldDivider({
  className,
  center = false,
}: {
  className?: string
  center?: boolean
}) {
  return (
    <div
      aria-hidden
      className={cn('gold-divider my-4', center && 'justify-center w-full', className)}
    >
      <span className="inline-block size-1.5 rotate-45 bg-gold-500" />
    </div>
  )
}
