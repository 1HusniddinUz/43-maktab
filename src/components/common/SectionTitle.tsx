import { cn } from '@/lib/utils'
import { GoldDivider } from './GoldDivider'

export function SectionTitle({
  title,
  subtitle,
  align = 'center',
  className,
}: {
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      <GoldDivider center={align === 'center'} />
      {subtitle && (
        <p className="max-w-2xl text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </div>
  )
}
