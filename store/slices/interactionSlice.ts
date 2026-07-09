import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import apiClient from '@/services/api'
import type { RootState } from '@/store/store'

export interface Interaction {
  id: string
  hcpId: string
  hcpName: string
  productDiscussed: string
  productNames: string[]
  sentiment: 'positive' | 'neutral' | 'negative'
  notes: string
  aiSummary: string
  samplesRequested: boolean
  followUpDate: string
  nextAction: string
  status: string
  interactionType: string
  createdAt: string
  updatedAt: string
}

export interface InteractionCreateInput {
  hcpId: string
  interactionType?: string
  productDiscussed?: string
  sentiment?: 'positive' | 'neutral' | 'negative'
  notes?: string
  aiSummary?: string
  samplesRequested?: boolean
  followUpDate?: string
  nextAction?: string
  status?: string
}

export interface InteractionState {
  interactions: Interaction[]
  currentInteraction: Interaction | null
  loading: boolean
  error: string | null
  totalCount: number
}

const initialState: InteractionState = {
  interactions: [],
  currentInteraction: null,
  loading: false,
  error: null,
  totalCount: 0,
}

const normalizeSentiment = (sentiment: string | null | undefined) => {
  const value = sentiment?.toLowerCase()
  if (value === 'positive' || value === 'negative' || value === 'neutral') {
    return value
  }
  return 'neutral'
}

const mapInteraction = (interaction: any): Interaction => {
  const productDiscussed = interaction.product_discussed || ''

  return {
    id: String(interaction.id),
    hcpId: String(interaction.hcp_id),
    hcpName: interaction.hcp?.name || 'Unknown HCP',
    productDiscussed,
    productNames: productDiscussed ? [productDiscussed] : [],
    sentiment: normalizeSentiment(interaction.sentiment),
    notes: interaction.notes || '',
    aiSummary: interaction.ai_summary || '',
    samplesRequested: Boolean(interaction.samples_requested),
    followUpDate: interaction.follow_up_date || '',
    nextAction: interaction.next_action || '',
    status: interaction.status || 'logged',
    interactionType: interaction.interaction_type || 'Visit',
    createdAt: interaction.created_at,
    updatedAt: interaction.updated_at,
  }
}

const getErrorMessage = (error: unknown) =>
  (error as any)?.response?.data?.detail ||
  (error as any)?.response?.data?.message ||
  (error as Error).message

export const fetchInteractions = createAsyncThunk(
  'interaction/fetchInteractions',
  async (
    {
      page,
      limit,
      hcpId,
      sentiment,
      from,
      to,
    }: {
      page: number
      limit: number
      hcpId?: string | null
      sentiment?: 'all' | 'positive' | 'neutral' | 'negative'
      from?: string | null
      to?: string | null
    },
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).auth.token
      const response = await apiClient.get('/interactions', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const interactions = response.data.map(mapInteraction).filter((item: Interaction) => {
        const createdAt = new Date(item.createdAt)

        return (
          (!hcpId || item.hcpId === hcpId) &&
          (!sentiment || sentiment === 'all' || item.sentiment === sentiment) &&
          (!from || createdAt >= new Date(from)) &&
          (!to || createdAt <= new Date(`${to}T23:59:59.999Z`))
        )
      })

      const start = (page - 1) * limit
      const end = start + limit

      return {
        data: interactions.slice(start, end),
        total: interactions.length,
      }
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  }
)

export const createInteraction = createAsyncThunk(
  'interaction/createInteraction',
  async (interaction: InteractionCreateInput, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).auth.token
      const response = await apiClient.post('/interactions', {
        hcp_id: Number(interaction.hcpId),
        interaction_type: interaction.interactionType || 'Visit',
        product_discussed: interaction.productDiscussed || null,
        sentiment: interaction.sentiment || null,
        notes: interaction.notes || null,
        ai_summary: interaction.aiSummary || null,
        samples_requested: interaction.samplesRequested || false,
        follow_up_date: interaction.followUpDate || null,
        next_action: interaction.nextAction || null,
        status: interaction.status || 'logged',
      }, {
        headers: { Authorization: `Bearer ${token}` },
      })

      return mapInteraction(response.data)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  }
)

export const updateInteraction = createAsyncThunk(
  'interaction/updateInteraction',
  async (
    { id, data }: { id: string; data: Partial<InteractionCreateInput> },
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).auth.token
      const response = await apiClient.put(`/interactions/${id}`, {
        ...(data.hcpId ? { hcp_id: Number(data.hcpId) } : {}),
        ...(data.interactionType ? { interaction_type: data.interactionType } : {}),
        ...(data.productDiscussed !== undefined
          ? { product_discussed: data.productDiscussed || null }
          : {}),
        ...(data.sentiment ? { sentiment: data.sentiment } : {}),
        ...(data.notes !== undefined ? { notes: data.notes || null } : {}),
        ...(data.aiSummary !== undefined
          ? { ai_summary: data.aiSummary || null }
          : {}),
        ...(data.samplesRequested !== undefined
          ? { samples_requested: data.samplesRequested }
          : {}),
        ...(data.followUpDate !== undefined
          ? { follow_up_date: data.followUpDate || null }
          : {}),
        ...(data.nextAction !== undefined
          ? { next_action: data.nextAction || null }
          : {}),
        ...(data.status ? { status: data.status } : {}),
      }, {
        headers: { Authorization: `Bearer ${token}` },
      })

      return mapInteraction(response.data)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  }
)

export const fetchInteractionById = createAsyncThunk(
  'interaction/fetchInteractionById',
  async (id: string, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).auth.token
      const response = await apiClient.get(`/interactions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      return mapInteraction(response.data)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  }
)

export const deleteInteraction = createAsyncThunk(
  'interaction/deleteInteraction',
  async (id: string, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).auth.token
      await apiClient.delete(`/interactions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      return id
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  }
)

const interactionSlice = createSlice({
  name: 'interaction',
  initialState,
  reducers: {
    setCurrentInteraction: (state, action: PayloadAction<Interaction | null>) => {
      state.currentInteraction = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    resetInteractions: (state) => {
      state.interactions = []
      state.currentInteraction = null
      state.totalCount = 0
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInteractions.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false
        state.interactions = action.payload.data
        state.totalCount = action.payload.total
      })
      .addCase(fetchInteractions.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createInteraction.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createInteraction.fulfilled, (state, action) => {
        state.loading = false
        state.interactions.unshift(action.payload)
        state.totalCount += 1
      })
      .addCase(createInteraction.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(updateInteraction.fulfilled, (state, action) => {
        const index = state.interactions.findIndex(
          (i) => i.id === action.payload.id
        )
        if (index !== -1) {
          state.interactions[index] = action.payload
        }
        state.currentInteraction = action.payload
      })
      .addCase(fetchInteractionById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInteractionById.fulfilled, (state, action) => {
        state.loading = false
        state.currentInteraction = action.payload
        const index = state.interactions.findIndex(
          (i) => i.id === action.payload.id
        )
        if (index === -1) {
          state.interactions.push(action.payload)
        } else {
          state.interactions[index] = action.payload
        }
      })
      .addCase(fetchInteractionById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
        state.currentInteraction = null
      })
      .addCase(deleteInteraction.fulfilled, (state, action) => {
        state.interactions = state.interactions.filter(
          (interaction) => interaction.id !== action.payload
        )
        state.totalCount = Math.max(0, state.totalCount - 1)
        if (state.currentInteraction?.id === action.payload) {
          state.currentInteraction = null
        }
      })
  },
})

export const { setCurrentInteraction, clearError, resetInteractions } =
  interactionSlice.actions
export default interactionSlice.reducer
