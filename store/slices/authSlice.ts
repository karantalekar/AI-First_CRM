import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import apiClient from '@/services/api'

export interface AuthState {
  user: {
    id: string
    email: string
    name: string
    role: string
  } | null
  token: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
}

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password })
      const data = response.data
      return {
        user: {
          ...data.user,
          id: String(data.user.id),
        },
        token: data.access_token,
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

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (
    {
      name,
      email,
      password,
      role,
    }: {
      name: string
      email: string
      password: string
      role: string
    },
    { rejectWithValue }
  ) => {
    try {
      await apiClient.post('/auth/register', { name, email, password, role })
      const response = await apiClient.post('/auth/login', { email, password })
      const data = response.data
      return {
        user: {
          ...data.user,
          id: String(data.user.id),
        },
        token: data.access_token,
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

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  return null
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.error = null
      })
  },
})

export const { setToken, clearError } = authSlice.actions
export default authSlice.reducer
