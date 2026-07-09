'use client'

import { Interaction } from '@/store/slices/interactionSlice'
import { Calendar, MessageSquare, CheckCircle } from 'lucide-react'

interface InteractionTimelineProps {
  interactions: Interaction[]
}

export function InteractionTimeline({ interactions }: InteractionTimelineProps) {
  const sortedInteractions = [...interactions].sort(
    (a, b) =>
      new Date(b.createdAt || 0).getTime() -
      new Date(a.createdAt || 0).getTime()
  )

  return (
    <div className="space-y-8">
      {sortedInteractions.map((interaction, index) => (
        <div key={interaction.id} className="flex gap-4">
          {/* Timeline dot and line */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <MessageSquare size={20} />
            </div>
            {index < sortedInteractions.length - 1 && (
              <div className="w-1 h-12 bg-border my-2" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pb-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-foreground">
                  {interaction.hcpName}
                </h4>
                <span className="text-xs text-muted-foreground">
                  {interaction.createdAt
                    ? new Date(interaction.createdAt).toLocaleDateString()
                    : 'Not set'}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-3">
                {interaction.notes}
              </p>

              <div className="flex flex-wrap gap-2">
                {interaction.productNames.map((product) => (
                  <span
                    key={product}
                    className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                  >
                    {product}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    interaction.sentiment === 'positive'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      : interaction.sentiment === 'negative'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}
                >
                  {interaction.sentiment.charAt(0).toUpperCase() +
                    interaction.sentiment.slice(1)}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar size={14} />
                  Follow-up:{' '}
                  {interaction.followUpDate
                    ? new Date(interaction.followUpDate).toLocaleDateString()
                    : 'Not set'}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {sortedInteractions.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle size={48} className="mx-auto mb-4 text-muted-foreground/50" />
          <p className="text-muted-foreground">No interactions yet</p>
        </div>
      )}
    </div>
  )
}
