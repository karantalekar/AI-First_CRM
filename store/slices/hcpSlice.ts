import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import apiClient from '@/services/api'
import type { RootState } from '@/store/store'

export interface HCP {
  id: string
  name: string
  email: string | null
  phone: string | null
  specialty: string | null
  organization: string | null
  city: string | null
  createdAt: string
}

export interface HCPState {
  hcps: HCP[]
  loading: boolean
  error: string | null
}

const initialState: HCPState = {
  hcps: [],
  loading: false,
  error: null,
}

export const fetchHCPs = createAsyncThunk(
  'hcp/fetchHCPs',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).auth.token
      const response = await apiClient.get('/hcps', {
        headers: { Authorization: `Bearer ${token}` },
      })
      return response.data.map((hcp: any) => ({
        id: String(hcp.id),
        name: hcp.name,
        email: hcp.email,
        phone: hcp.phone,
        specialty: hcp.specialty,
        organization: hcp.organization,
        city: hcp.city,
        createdAt: hcp.created_at,
      }))
    } catch (error) {
      const message =
        (error as any)?.response?.data?.detail ||
        (error as any)?.response?.data?.message ||
        (error as Error).message
      return rejectWithValue(message)
    }
  }
)

export const createHCP = createAsyncThunk(
  'hcp/createHCP',
  async (
    hcp: {
      name: string
      specialty?: string
      organization?: string
      city?: string
      email?: string
      phone?: string
    },
    { getState, rejectWithValue }
  ) => {
    try {
      const token = (getState() as RootState).auth.token
      const response = await apiClient.post('/hcps', hcp, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = response.data
      return {
        id: String(data.id),
        name: data.name,
        email: data.email,
        phone: data.phone,
        specialty: data.specialty,
        organization: data.organization,
        city: data.city,
        createdAt: data.created_at,
      }
    } catch (error) {
      const message =
        (error as any)?.response?.data?.detail ||
        (error as any)?.response?.data?.message ||
        (error as Error).message
      return rejectWithValue(message)
    }
  }
)

const hcpSlice = createSlice({
  name: 'hcp',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHCPs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchHCPs.fulfilled, (state, action) => {
        state.loading = false
        state.hcps = action.payload
      })
      .addCase(fetchHCPs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createHCP.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createHCP.fulfilled, (state, action) => {
        state.loading = false
        state.hcps.push(action.payload)
      })
      .addCase(createHCP.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { clearError } = hcpSlice.actions
export default hcpSlice.reducer
