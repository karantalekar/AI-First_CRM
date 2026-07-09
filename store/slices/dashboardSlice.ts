import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface DashboardState {
  selectedHcpId: string | null
  selectedProducts: string[]
  dateRange: {
    from: string | null
    to: string | null
  }
  sentimentFilter: 'all' | 'positive' | 'neutral' | 'negative'
  currentPage: number
  itemsPerPage: number
}

const initialState: DashboardState = {
  selectedHcpId: null,
  selectedProducts: [],
  dateRange: {
    from: null,
    to: null,
  },
  sentimentFilter: 'all',
  currentPage: 1,
  itemsPerPage: 10,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSelectedHcp: (state, action: PayloadAction<string | null>) => {
      state.selectedHcpId = action.payload
      state.currentPage = 1
    },
    setSelectedProducts: (state, action: PayloadAction<string[]>) => {
      state.selectedProducts = action.payload
      state.currentPage = 1
    },
    setDateRange: (
      state,
      action: PayloadAction<{ from: string | null; to: string | null }>
    ) => {
      state.dateRange = action.payload
      state.currentPage = 1
    },
    setSentimentFilter: (
      state,
      action: PayloadAction<'all' | 'positive' | 'neutral' | 'negative'>
    ) => {
      state.sentimentFilter = action.payload
      state.currentPage = 1
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    resetFilters: (state) => {
      state.selectedHcpId = null
      state.selectedProducts = []
      state.dateRange = { from: null, to: null }
      state.sentimentFilter = 'all'
      state.currentPage = 1
    },
  },
})

export const {
  setSelectedHcp,
  setSelectedProducts,
  setDateRange,
  setSentimentFilter,
  setCurrentPage,
  resetFilters,
} = dashboardSlice.actions
export default dashboardSlice.reducer
