'use client'

import { useState } from 'react'
import { StructuredFormTab } from '@/components/features/StructuredFormTab'
import { AIAssistantTab } from '@/components/features/AIAssistantTab'
import { Bot, ClipboardList } from 'lucide-react'

export default function NewInteractionPage() {
  const [activeTab, setActiveTab] = useState<'form' | 'ai'>('form')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Log Interaction</h1>
          <p className="text-muted-foreground mt-1">
            Record HCP engagement using a structured entry or the backend AI
            agent
          </p>
        </div>
        <div className="inline-flex w-full sm:w-auto rounded-lg border border-border bg-muted/40 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'form'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <ClipboardList size={16} />
            Structured
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ai')}
            className={`flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'ai'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Bot size={16} />
            AI Assistant
          </button>
        </div>
      </div>

      {activeTab === 'form' && <StructuredFormTab />}
      {activeTab === 'ai' && <AIAssistantTab />}
    </div>
  )
}
