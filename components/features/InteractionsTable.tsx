'use client'

import { Interaction } from '@/store/slices/interactionSlice'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface InteractionsTableProps {
  interactions: Interaction[]
  loading: boolean
  currentPage: number
  totalCount: number
  itemsPerPage: number
  onPageChange: (page: number) => void
}

export function InteractionsTable({
  interactions,
  loading,
  currentPage,
  totalCount,
  itemsPerPage,
  onPageChange,
}: InteractionsTableProps) {
  const totalPages = Math.ceil(totalCount / itemsPerPage)
  const hasNextPage = currentPage < totalPages
  const hasPrevPage = currentPage > 1

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'negative':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
    }
  }

  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading interactions...</p>
        </div>
      </div>
    )
  }

  if (interactions.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-96">
        <p className="text-muted-foreground mb-4">No interactions found</p>
        <Link href="/interactions/new">
          <Button>Create First Interaction</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left font-semibold text-foreground">
                  HCP
                </th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">
                  Products
                </th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">
                  Sentiment
                </th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">
                  Notes
                </th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">
                  Follow-up
                </th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">
                  Created
                </th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {interactions.map((interaction) => (
                <tr
                  key={interaction.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-foreground">
                    {interaction.hcpName}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    <div className="flex flex-wrap gap-1">
                      {interaction.productNames.slice(0, 2).map((product) => (
                        <span
                          key={product}
                          className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                        >
                          {product}
                        </span>
                      ))}
                      {interaction.productNames.length > 2 && (
                        <span className="inline-block px-2 py-1 text-xs text-muted-foreground">
                          +{interaction.productNames.length - 2} more
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getSentimentColor(
                        interaction.sentiment
                      )}`}
                    >
                      {interaction.sentiment.charAt(0).toUpperCase() +
                        interaction.sentiment.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-foreground max-w-xs truncate">
                    {interaction.notes}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {interaction.followUpDate
                      ? new Date(interaction.followUpDate).toLocaleDateString()
                      : 'Not set'}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {interaction.createdAt
                      ? new Date(interaction.createdAt).toLocaleDateString()
                      : 'Not set'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/interactions/${interaction.id}`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages} ({totalCount} total)
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!hasPrevPage}
              onClick={() => onPageChange(currentPage - 1)}
            >
              <ChevronLeft size={16} />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!hasNextPage}
              onClick={() => onPageChange(currentPage + 1)}
            >
              Next
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
