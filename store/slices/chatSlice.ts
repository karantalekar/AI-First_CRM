import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface ExtractedData {
  products: string[]
  sentiment: 'positive' | 'neutral' | 'negative'
  followUpDate: string | null
  keyPoints: string[]
}

export interface ChatState {
  messages: Message[]
  extractedData: ExtractedData | null
  isLoading: boolean
}

const initialState: ChatState = {
  messages: [],
  extractedData: null,
  isLoading: false,
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload)
    },
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload
    },
    setExtractedData: (state, action: PayloadAction<ExtractedData>) => {
      state.extractedData = action.payload
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    clearChat: (state) => {
      state.messages = []
      state.extractedData = null
    },
  },
})

export const {
  addMessage,
  setMessages,
  setExtractedData,
  setIsLoading,
  clearChat,
} = chatSlice.actions
export default chatSlice.reducer
