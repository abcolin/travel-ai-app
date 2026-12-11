import type { Metadata } from 'next'

import { Navbar } from '@/components/navbar'
import { FeatureGrid } from '@/components/feature-grid'

export const metadata: Metadata = {
  title: '控制台 · Travel AI App',
  description: '未来功能的占位控制台。',
}

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            控制台
          </h1>
          <p className="leading-relaxed text-muted-foreground">
            这里将承载行程与智能助手等功能，目前为占位内容。
          </p>
        </header>
        <FeatureGrid />
      </main>
    </>
  )
}
