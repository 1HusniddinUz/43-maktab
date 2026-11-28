import * as React from 'react'
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import { FaChevronDown } from 'react-icons/fa6'
import { cn } from '@/lib/utils'

export function NavigationMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      // Viewport ISHLATILMAYDI — har bir Content o'z Item'i ostida joylashadi
      delayDuration={80}
      skipDelayDuration={200}
      className={cn('relative z-40 flex max-w-max flex-1 items-center', className)}
      {...props}
    >
      {children}
    </NavigationMenuPrimitive.Root>
  )
}

export function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      className={cn('flex flex-1 list-none items-center gap-0.5', className)}
      {...props}
    />
  )
}

export function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  // relative — Content shu item ostiga tushishi uchun
  return (
    <NavigationMenuPrimitive.Item className={cn('relative', className)} {...props} />
  )
}

export const NavigationMenuLink = NavigationMenuPrimitive.Link

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      className={cn(
        'group inline-flex h-10 w-max items-center justify-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      {...props}
    >
      {children}
      <FaChevronDown
        className="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
        aria-hidden
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

export function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      className={cn(
        // Har bir item ostida: top-full + left-0, markazga emas
        'absolute left-0 top-full mt-2 origin-top',
        'data-[motion=from-start]:animate-in data-[motion=from-end]:animate-in',
        'data-[motion=to-start]:animate-out data-[motion=to-end]:animate-out',
        'data-[state=open]:fade-in data-[state=closed]:fade-out',
        className,
      )}
      {...props}
    />
  )
}
