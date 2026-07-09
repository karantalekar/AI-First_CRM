'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { createInteraction } from '@/store/slices/interactionSlice'
import { addNotification } from '@/store/slices/uiSlice'
import { createHCP, fetchHCPs } from '@/store/slices/hcpSlice'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import {
  Building2,
  CalendarDays,
  Check,
  Loader2,
  Plus,
  Stethoscope,
  UserRound,
} from 'lucide-react'

const interactionSchema = z.object({
  hcpId: z.string().min(1, 'Please select an HCP'),
  productDiscussed: z.string().min(1, 'Please enter the product discussed'),
  sentiment: z.enum(['positive', 'neutral', 'negative']),
  notes: z.string().min(10, 'Notes must be at least 10 characters'),
  followUpDate: z.string().min(1, 'Please select a follow-up date'),
  samplesRequested: z.boolean().optional(),
  nextAction: z.string().optional(),
})

const hcpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  specialty: z.string().optional(),
  organization: z.string().optional(),
  city: z.string().optional(),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().optional(),
})

type InteractionFormData = z.infer<typeof interactionSchema>
type HCPFormData = z.infer<typeof hcpSchema>

const inputClass =
  'w-full h-10 px-3 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50'
const labelClass = 'block text-sm font-medium text-foreground mb-2'
const errorClass = 'text-destructive text-xs mt-1'

export function StructuredFormTab() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { hcps, loading: hcpsLoading } = useAppSelector((state) => state.hcp)
  const { loading } = useAppSelector((state) => state.interaction)
  const [showHcpForm, setShowHcpForm] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<InteractionFormData>({
    resolver: zodResolver(interactionSchema),
    defaultValues: {
      sentiment: 'neutral',
      samplesRequested: false,
    },
  })

  const {
    register: registerHcp,
    handleSubmit: handleHcpSubmit,
    reset: resetHcpForm,
    formState: { errors: hcpErrors },
  } = useForm<HCPFormData>({
    resolver: zodResolver(hcpSchema),
  })

  const selectedHcpId = watch('hcpId')
  const selectedHcp = hcps.find((hcp) => hcp.id === selectedHcpId)

  useEffect(() => {
    if (hcps.length === 0) {
      dispatch(fetchHCPs())
    }
  }, [dispatch, hcps.length])

  const onCreateHcp = async (data: HCPFormData) => {
    const result = await dispatch(
      createHCP({
        name: data.name,
        specialty: data.specialty || undefined,
        organization: data.organization || undefined,
        city: data.city || undefined,
        email: data.email || undefined,
        phone: data.phone || undefined,
      })
    )

    if (createHCP.fulfilled.match(result)) {
      const hcp = result.payload
      setValue('hcpId', hcp.id, { shouldValidate: true })
      resetHcpForm()
      setShowHcpForm(false)
      dispatch(
        addNotification({
          message: 'HCP created successfully',
          type: 'success',
        })
      )
    } else {
      dispatch(
        addNotification({
          message: 'Failed to create HCP',
          type: 'error',
        })
      )
    }
  }

  const onSubmit = async (data: InteractionFormData) => {
    const result = await dispatch(
      createInteraction({
        hcpId: data.hcpId,
        productDiscussed: data.productDiscussed,
        sentiment: data.sentiment,
        notes: data.notes,
        followUpDate: data.followUpDate,
        samplesRequested: data.samplesRequested || false,
        nextAction: data.nextAction || undefined,
      })
    )

    if (result.meta.requestStatus === 'fulfilled') {
      dispatch(
        addNotification({
          message: 'Interaction created successfully',
          type: 'success',
        })
      )
      router.push('/dashboard')
    } else {
      dispatch(
        addNotification({
          message: 'Failed to create interaction',
          type: 'error',
        })
      )
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-6">
      <div className="space-y-6">
        <section className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                <UserRound size={18} className="text-primary" />
                HCP
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {hcps.length} records available
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowHcpForm((value) => !value)}
              className="gap-2"
            >
              <Plus size={16} />
              New HCP
            </Button>
          </div>

          <div className="p-5 space-y-5">
            <div>
              <label htmlFor="hcpId" className={labelClass}>
                Healthcare Provider
              </label>
              <select
                {...register('hcpId')}
                id="hcpId"
                disabled={hcpsLoading}
                className={inputClass}
              >
                <option value="">Select an HCP</option>
                {hcps.map((hcp) => (
                  <option key={hcp.id} value={hcp.id}>
                    {hcp.name}
                    {hcp.specialty ? ` - ${hcp.specialty}` : ''}
                  </option>
                ))}
              </select>
              {errors.hcpId && (
                <p className={errorClass}>{errors.hcpId.message}</p>
              )}
            </div>

            {showHcpForm && (
              <div className="border border-border rounded-lg bg-muted/30 p-4">
                <form
                  id="new-hcp-form"
                  onSubmit={handleHcpSubmit(onCreateHcp)}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div>
                    <label className={labelClass}>Name</label>
                    <input {...registerHcp('name')} className={inputClass} />
                    {hcpErrors.name && (
                      <p className={errorClass}>{hcpErrors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Specialty</label>
                    <input
                      {...registerHcp('specialty')}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Organization</label>
                    <input
                      {...registerHcp('organization')}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>City</label>
                    <input {...registerHcp('city')} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      {...registerHcp('email')}
                      type="email"
                      className={inputClass}
                    />
                    {hcpErrors.email && (
                      <p className={errorClass}>{hcpErrors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input {...registerHcp('phone')} className={inputClass} />
                  </div>
                  <div className="md:col-span-2 flex flex-wrap gap-3">
                    <Button type="submit" disabled={hcpsLoading} className="gap-2">
                      {hcpsLoading ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Check size={16} />
                      )}
                      Save HCP
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowHcpForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </section>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <section className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                <Stethoscope size={18} className="text-primary" />
                Interaction Details
              </h2>
            </div>

            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="productDiscussed" className={labelClass}>
                  Product Discussed
                </label>
                <input
                  {...register('productDiscussed')}
                  id="productDiscussed"
                  className={inputClass}
                />
                {errors.productDiscussed && (
                  <p className={errorClass}>{errors.productDiscussed.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="sentiment" className={labelClass}>
                  Sentiment
                </label>
                <select
                  {...register('sentiment')}
                  id="sentiment"
                  className={inputClass}
                >
                  <option value="positive">Positive</option>
                  <option value="neutral">Neutral</option>
                  <option value="negative">Negative</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="notes" className={labelClass}>
                  Notes
                </label>
                <textarea
                  {...register('notes')}
                  id="notes"
                  rows={6}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y min-h-36"
                />
                {errors.notes && (
                  <p className={errorClass}>{errors.notes.message}</p>
                )}
              </div>
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                <CalendarDays size={18} className="text-primary" />
                Follow-Up
              </h2>
            </div>

            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="followUpDate" className={labelClass}>
                  Follow-up Date
                </label>
                <input
                  {...register('followUpDate')}
                  type="date"
                  id="followUpDate"
                  className={inputClass}
                />
                {errors.followUpDate && (
                  <p className={errorClass}>{errors.followUpDate.message}</p>
                )}
              </div>

              <label className="flex items-center gap-3 h-10 mt-7 text-sm text-foreground">
                <input
                  type="checkbox"
                  {...register('samplesRequested')}
                  className="w-4 h-4 rounded border-input"
                />
                Samples requested
              </label>

              <div className="md:col-span-2">
                <label htmlFor="nextAction" className={labelClass}>
                  Next Action
                </label>
                <input
                  {...register('nextAction')}
                  id="nextAction"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/dashboard')}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="gap-2">
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Check size={16} />
              )}
              {loading ? 'Creating...' : 'Create Interaction'}
            </Button>
          </div>
        </form>
      </div>

      <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
        <div className="bg-card border border-border rounded-lg p-5">
          <p className="text-sm font-medium text-foreground mb-3">Selected HCP</p>
          {selectedHcp ? (
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <UserRound size={18} className="text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">{selectedHcp.name}</p>
                  <p className="text-muted-foreground">
                    {selectedHcp.specialty || 'Specialty not set'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 size={18} className="text-primary mt-0.5" />
                <div>
                  <p className="text-foreground">
                    {selectedHcp.organization || 'Organization not set'}
                  </p>
                  <p className="text-muted-foreground">
                    {selectedHcp.city || 'City not set'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No HCP selected.
            </p>
          )}
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <p className="text-sm font-medium text-foreground mb-3">Required</p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" />
              HCP
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" />
              Product
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" />
              Notes
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" />
              Follow-up date
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
