'use client'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  setSelectedHcp,
  setSentimentFilter,
  setDateRange,
  resetFilters,
} from '@/store/slices/dashboardSlice'
import { Button } from '@/components/ui/button'
import { Filter, X } from 'lucide-react'

export function DashboardFilters() {
  const dispatch = useAppDispatch()
  const { selectedHcpId, sentimentFilter } = useAppSelector(
    (state) => state.dashboard
  )
  const { dateRange } = useAppSelector((state) => state.dashboard)
  const { hcps } = useAppSelector((state) => state.hcp)

  const sentiments = [
    { value: 'all', label: 'All' },
    { value: 'positive', label: 'Positive' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'negative', label: 'Negative' },
  ]

  const hasActiveFilters =
    selectedHcpId ||
    sentimentFilter !== 'all' ||
    dateRange.from ||
    dateRange.to

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter size={20} className="text-primary" />
        <h3 className="font-semibold text-foreground">Filters</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* HCP Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Healthcare Provider
          </label>
          <select
            value={selectedHcpId || ''}
            onChange={(e) =>
              dispatch(setSelectedHcp(e.target.value || null))
            }
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All HCPs</option>
            {hcps.map((hcp) => (
              <option key={hcp.id} value={hcp.id}>
                {hcp.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sentiment Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Sentiment
          </label>
          <select
            value={sentimentFilter}
            onChange={(e) =>
              dispatch(
                setSentimentFilter(
                  e.target.value as
                    | 'all'
                    | 'positive'
                    | 'neutral'
                    | 'negative'
                )
              )
            }
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {sentiments.map((sentiment) => (
              <option key={sentiment.value} value={sentiment.value}>
                {sentiment.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => dispatch(resetFilters())}
              className="gap-2 w-full"
            >
              <X size={16} />
              Reset Filters
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Created From
          </label>
          <input
            type="date"
            value={dateRange.from || ''}
            onChange={(e) =>
              dispatch(
                setDateRange({
                  ...dateRange,
                  from: e.target.value || null,
                })
              )
            }
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Created To
          </label>
          <input
            type="date"
            value={dateRange.to || ''}
            onChange={(e) =>
              dispatch(
                setDateRange({
                  ...dateRange,
                  to: e.target.value || null,
                })
              )
            }
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
    </div>
  )
}
