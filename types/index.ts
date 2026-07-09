export interface Product {
  id: string
  name: string
  category: string
}

export interface Sentiment {
  value: 'positive' | 'neutral' | 'negative'
  label: string
}

export interface TimelineEvent {
  id: string
  title: string
  description: string
  date: string
  type: 'interaction' | 'follow-up' | 'note'
}

export interface APIResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

export interface FormattedInteraction {
  id: string
  hcpName: string
  products: string[]
  sentiment: Sentiment['value']
  notes: string
  followUpDate: string
  createdAt: string
}
