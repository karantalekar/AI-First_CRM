'use client'

import { useParams, useRouter } from 'next/navigation'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { useEffect, useState } from 'react'
import { deleteInteraction, fetchInteractionById } from '@/store/slices/interactionSlice'
import { addNotification } from '@/store/slices/uiSlice'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Loader2, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default function InteractionDetailPage() {
  const params = useParams()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { currentInteraction, loading } = useAppSelector((state) => state.interaction)
  const [mounted, setMounted] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const id = typeof params.id === 'string' ? params.id : params.id?.[0]
    if (mounted && id) {
      dispatch(fetchInteractionById(id))
    }
  }, [dispatch, mounted, params.id])

  if (!mounted) {
    return null
  }

  const interaction = currentInteraction

  const handleDelete = async () => {
    if (!interaction) return

    setDeleting(true)
    const result = await dispatch(deleteInteraction(interaction.id))
    setDeleting(false)

    if (result.meta.requestStatus === 'fulfilled') {
      dispatch(
        addNotification({
          message: 'Interaction deleted',
          type: 'success',
        })
      )
      router.push('/dashboard')
    } else {
      dispatch(
        addNotification({
          message: 'Failed to delete interaction',
          type: 'error',
        })
      )
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!interaction) {
    return (
      <div className="flex flex-col items-center justify-center min-h-96 gap-4">
        <p className="text-muted-foreground">Interaction not found</p>
        <Link href="/dashboard">
          <Button>Back to Dashboard</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft size={20} />
          Back
        </button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            disabled={deleting}
            className="gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            {deleting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* HCP Info */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {interaction.hcpName}
            </h2>
            <p className="text-muted-foreground mb-4">
              Interaction on{' '}
              {interaction.createdAt
                ? new Date(interaction.createdAt).toLocaleDateString()
                : 'Not set'}
            </p>
          </div>

          {/* Notes */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">Notes</h3>
            <p className="text-foreground whitespace-pre-wrap">{interaction.notes}</p>
          </div>

          {/* Products */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">Products Discussed</h3>
            <div className="flex flex-wrap gap-2">
              {interaction.productNames.map((product) => (
                <span
                  key={product}
                  className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium"
                >
                  {product}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div className="space-y-4">
          {/* Sentiment */}
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Sentiment</p>
            <span
              className={`inline-block px-3 py-1 rounded-lg font-medium ${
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
          </div>

          {/* Follow-up Date */}
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Follow-up Date</p>
            <p className="text-lg font-semibold text-foreground">
              {interaction.followUpDate
                ? new Date(interaction.followUpDate).toLocaleDateString()
                : 'Not set'}
            </p>
            {interaction.followUpDate &&
              new Date(interaction.followUpDate) < new Date() && (
              <p className="text-sm text-destructive mt-2">Overdue</p>
            )}
          </div>

          {/* Created */}
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Created</p>
            <p className="text-foreground">
              {interaction.createdAt
                ? new Date(interaction.createdAt).toLocaleDateString()
                : 'Not set'}
            </p>
          </div>

          {/* Updated */}
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Last Updated</p>
            <p className="text-foreground">
              {interaction.updatedAt
                ? new Date(interaction.updatedAt).toLocaleDateString()
                : 'Not set'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
