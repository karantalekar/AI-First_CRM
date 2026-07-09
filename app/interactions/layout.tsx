'use client'

import { Sidebar } from '@/components/features/Sidebar'
import { Navbar } from '@/components/features/Navbar'

export default function InteractionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="min-h-screen lg:pl-64">
        <Navbar />
        <main className="pt-20 pb-8 px-6 lg:px-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  )
}
