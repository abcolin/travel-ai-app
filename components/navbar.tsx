import Link from 'next/link'
import { Compass } from 'lucide-react'

import { buttonVariants } from '@/components/button'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: '首页' },
  { href: '/dashboard', label: '控制台' },
]

export function Navbar() {
  return (
    <header className="border-b border-border bg-background">
      <nav
        aria-label="主导航"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Compass className="size-5 text-primary" aria-hidden="true" />
          <span>Travel AI</span>
        </Link>
        <ul className="flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(buttonVariants({ variant: 'ghost' }))}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
