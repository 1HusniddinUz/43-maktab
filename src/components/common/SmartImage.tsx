import { cn } from '@/lib/utils'
import { useLocalized } from '@/lib/useLocalized'
import type { SchoolImage } from '@/data/images'

interface SmartImageProps {
  image: SchoolImage
  className?: string
  sizes?: string
  priority?: boolean
}

/** Maktab rasmini lazy-load, aniq o'lcham va lokalizatsiyalangan alt bilan chizadi. */
export function SmartImage({ image, className, priority = false }: SmartImageProps) {
  const t = useLocalized()
  return (
    <img
      src={image.src}
      alt={t(image.alt)}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={cn('h-full w-full object-cover', className)}
    />
  )
}
