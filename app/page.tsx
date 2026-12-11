import Link from 'next/link'
import { ArrowRight, BedDouble, Plane, Ticket } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { buttonVariants } from '@/components/button'
import { Card, CardDescription, CardTitle } from '@/components/card'
import { Navbar } from '@/components/navbar'
import { cn } from '@/lib/utils'

type Feature = {
  title: string
  description: string
  icon: LucideIcon
}

const features: Feature[] = [
  {
    title: 'Find the best flights',
    description:
      'Compare routes, layovers, and fares across airlines to land the right flight for your schedule.',
    icon: Plane,
  },
  {
    title: 'Book your ideal hotel',
    description:
      'Get stays matched to your budget, neighborhood, and travel style, without endless tabs.',
    icon: BedDouble,
  },
  {
    title: 'Discover activities',
    description:
      'Surface tours, restaurants, and local experiences that fit naturally into each day of your trip.',
    icon: Ticket,
  },
]

const GITHUB_URL = 'https://github.com'

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />

      <main className="flex flex-1 flex-col">
        <section
          aria-labelledby="hero-title"
          className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-6 py-24 text-center md:py-32"
        >
          <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs tracking-wide text-muted-foreground">
            AI travel planning
          </span>
          <h1
            id="hero-title"
            className="text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            Plan your perfect trip with AI
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Flights, hotels, and activities in seconds with intelligent
            planning.
          </p>
          <Link
            href="/dashboard"
            className={cn(buttonVariants(), 'h-11 gap-2 px-6 text-base')}
          >
            Get Started
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>

        <section
          id="features"
          aria-labelledby="features-title"
          className="border-t border-border bg-muted/40"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20">
            <div className="flex flex-col items-center gap-3 text-center">
              <h2
                id="features-title"
                className="text-3xl font-semibold tracking-tight text-balance"
              >
                Features
              </h2>
              <p className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
                Everything you need to go from idea to itinerary.
              </p>
            </div>

            <ul className="grid gap-6 md:grid-cols-3">
              {features.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <Card className="h-full gap-4 transition-colors hover:border-primary/40">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <p>© Travel AI App 2025</p>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  )
}
