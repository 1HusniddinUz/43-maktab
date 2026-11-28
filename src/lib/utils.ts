import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Tailwind klasslarini xavfsiz birlashtirish (shadcn uslubi). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
