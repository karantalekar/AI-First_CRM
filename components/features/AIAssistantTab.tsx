'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addMessage, setIsLoading, clearChat } from '@/store/slices/chatSlice'
import { addNotification } from '@/store/slices/uiSlice'
import { Button } from '@/components/ui/button'
import apiClient from '@/services/api'
import {
  Bot,
  CheckCircle2,
  Database,
  Loader2,
  Send,
  Trash2,
  UserRound,
} from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'

const formatLabel = (key: string) =>
  key.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())

const formatAgentData = (data: Record<string, unknown>) =>
  Object.entries(data)
    .filter(([, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => `${formatLabel(key)}: ${formatValue(value)}`)
    .join('\n')

const formatValue = (value: unknown) =>
  typeof value === 'object' ? JSON.stringify(value) : String(value)

export function AIAssistantTab() {
  const dispatch = useAppDispatch()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState('')
  const [lastResult, setLastResult] = useState<Record<string, unknown> | null>(
    null
  )
  const { messages, isLoading } = useAppSelector((state) => state.chat)
  const { token } = useAppSelector((state) => state.auth)

  const resultRows = useMemo(
    () =>
      lastResult
        ? Object.entries(lastResult).filter(
            ([, value]) => value !== null && value !== undefined && value !== ''
          )
        : [],
    [lastResult]
  )

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (messages.length === 0) {
      dispatch(
        addMessage({
          id: uuidv4(),
          role: 'assistant',
          content:
            'Send the visit notes and I will log the interaction through the backend agent.',
          timestamp: new Date().toISOString(),
        })
      )
    }
  }, [dispatch, messages.length])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    const message = input.trim()
    if (!message || isLoading) return

    dispatch(
      addMessage({
        id: uuidv4(),
        role: 'user',
        content: message,
        timestamp: new Date().toISOString(),
      })
    )
    setInput('')
    dispatch(setIsLoading(true))

    try {
      const response = await apiClient.post(
        '/agent/log-interaction',
        { message },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      const data = response.data?.data || {}
      setLastResult(data)

      dispatch(
        addMessage({
          id: uuidv4(),
          role: 'assistant',
          content:
            formatAgentData(data) ||
            'The backend agent logged the interaction.',
          timestamp: new Date().toISOString(),
        })
      )
      dispatch(
        addNotification({
          message: 'Interaction logged by AI assistant',
          type: 'success',
        })
      )
    } catch (error) {
      const message =
        (error as any)?.response?.data?.detail ||
        (error as any)?.response?.data?.message ||
        (error as Error).message
      dispatch(
        addMessage({
          id: uuidv4(),
          role: 'assistant',
          content: `Unable to log interaction: ${message}`,
          timestamp: new Date().toISOString(),
        })
      )
      dispatch(
        addNotification({
          message: 'AI logging failed',
          type: 'error',
        })
      )
    } finally {
      dispatch(setIsLoading(false))
    }
  }

  const handleClear = () => {
    setLastResult(null)
    dispatch(clearChat())
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-6">
      <section className="bg-card border border-border rounded-lg overflow-hidden min-h-[620px] flex flex-col">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-primary/10 text-primary flex items-center justify-center">
              <Bot size={18} />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                AI Interaction Logger
              </h2>
              <p className="text-sm text-muted-foreground">
                Connected to backend agent
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClear}
            className="gap-2"
          >
            <Trash2 size={16} />
            Clear
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-muted/20">
          {messages.map((message) => {
            const isUser = message.role === 'user'
            return (
              <div
                key={message.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-md bg-card border border-border flex items-center justify-center shrink-0">
                    <Bot size={16} className="text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] px-4 py-3 rounded-lg border text-sm leading-6 whitespace-pre-wrap ${
                    isUser
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-foreground border-border'
                  }`}
                >
                  {message.content}
                </div>
                {isUser && (
                  <div className="w-8 h-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                    <UserRound size={16} />
                  </div>
                )}
              </div>
            )
          })}
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-md bg-card border border-border flex items-center justify-center shrink-0">
                <Bot size={16} className="text-primary" />
              </div>
              <div className="bg-card border border-border text-foreground px-4 py-3 rounded-lg">
                <Loader2 size={16} className="animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-border p-4 bg-card">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Summarize the HCP visit..."
              disabled={isLoading}
              className="flex-1 h-10 px-3 border border-input rounded-md bg-background text-foreground text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
            />
            <Button
              type="submit"
              size="sm"
              disabled={isLoading || !input.trim()}
              className="gap-2 h-10"
            >
              {isLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={16} />
              )}
              Send
            </Button>
          </form>
        </div>
      </section>

      <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-md bg-primary/10 text-primary flex items-center justify-center">
              <Database size={18} />
            </div>
            <div>
              <p className="font-semibold text-foreground">Captured Record</p>
              <p className="text-sm text-muted-foreground">
                {resultRows.length > 0 ? 'Saved to database' : 'Waiting'}
              </p>
            </div>
          </div>

          {resultRows.length > 0 ? (
            <div className="space-y-3">
              {resultRows.map(([key, value]) => (
                <div
                  key={key}
                  className="border border-border rounded-md px-3 py-2"
                >
                  <p className="text-xs text-muted-foreground mb-1">
                    {formatLabel(key)}
                  </p>
                  <p className="text-sm text-foreground break-words">
                    {formatValue(value)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-border rounded-md p-4 text-sm text-muted-foreground">
              No captured fields yet.
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <p className="text-sm font-medium text-foreground mb-3">Agent Flow</p>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-primary" />
              Extract HCP context
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-primary" />
              Create or match HCP
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-primary" />
              Save interaction
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
