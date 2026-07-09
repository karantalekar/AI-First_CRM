'use client'

import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchInteractions } from '@/store/slices/interactionSlice'
import { fetchHCPs } from '@/store/slices/hcpSlice'
import { setCurrentPage } from '@/store/slices/dashboardSlice'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { InteractionsTable } from '@/components/features/InteractionsTable'
import { DashboardFilters } from '@/components/features/DashboardFilters'
import { Plus, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const dispatch = useAppDispatch()
  const { interactions, loading, totalCount, error } = useAppSelector(
    (state) => state.interaction
  )
  const { currentPage, itemsPerPage } = useAppSelector(
    (state) => state.dashboard
  )
  const { selectedHcpId, sentimentFilter, dateRange } =
    useAppSelector((state) => state.dashboard)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      dispatch(fetchHCPs())
      dispatch(
        fetchInteractions({
          page: currentPage,
          limit: itemsPerPage,
          hcpId: selectedHcpId,
          sentiment: sentimentFilter,
          from: dateRange.from,
          to: dateRange.to,
        })
      )
    }
  }, [
    dispatch,
    mounted,
    currentPage,
    itemsPerPage,
    selectedHcpId,
    sentimentFilter,
    dateRange,
  ])

  if (!mounted) {
    return null
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="text-primary" />
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage HCP interactions and track engagement
          </p>
        </div>
        <Link href="/interactions/new">
          <Button className="gap-2">
            <Plus size={20} />
            New Interaction
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Interactions</p>
          <p className="text-3xl font-bold text-foreground">{totalCount}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground mb-2">This Month</p>
          <p className="text-3xl font-bold text-foreground">
            {interactions.length}
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground mb-2">Follow-ups Due</p>
          <p className="text-3xl font-bold text-foreground">
            {
              interactions.filter(
                (i) => i.followUpDate && new Date(i.followUpDate) < new Date()
              ).length
            }
          </p>
        </div>
      </div>

      {/* Filters */}
      <DashboardFilters />

      {/* Error Message */}
      {error && (
        <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-4">
          {error}
        </div>
      )}

      {/* Interactions Table */}
      <InteractionsTable
        interactions={interactions}
        loading={loading}
        currentPage={currentPage}
        totalCount={totalCount}
        itemsPerPage={itemsPerPage}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />
    </div>
  )
}
