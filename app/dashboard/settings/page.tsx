'use client'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setTheme } from '@/store/slices/uiSlice'
import { Button } from '@/components/ui/button'
import { Settings, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function SettingsPage() {
  const dispatch = useAppDispatch()
  const { theme } = useAppSelector((state) => state.ui)
  const { user } = useAppSelector((state) => state.auth)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    dispatch(setTheme(newTheme))
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Settings className="text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">Manage your preferences</p>
      </div>

      {/* Account Settings */}
      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Account</h2>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Email
          </label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full px-4 py-2 border border-input rounded-md bg-muted text-foreground disabled:opacity-75"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Name
          </label>
          <input
            type="text"
            value={user?.name || ''}
            disabled
            className="w-full px-4 py-2 border border-input rounded-md bg-muted text-foreground disabled:opacity-75"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Role
          </label>
          <input
            type="text"
            value={user?.role || ''}
            disabled
            className="w-full px-4 py-2 border border-input rounded-md bg-muted text-foreground disabled:opacity-75"
          />
        </div>
      </div>

      {/* Theme Settings */}
      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Appearance</h2>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Theme
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => handleThemeChange('light')}
              className={`flex flex-col items-center gap-2 p-4 border rounded-lg transition-colors ${
                theme === 'light'
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary'
              }`}
            >
              <Sun size={24} />
              <span className="text-sm font-medium">Light</span>
            </button>
            <button
              onClick={() => handleThemeChange('dark')}
              className={`flex flex-col items-center gap-2 p-4 border rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary'
              }`}
            >
              <Moon size={24} />
              <span className="text-sm font-medium">Dark</span>
            </button>
            <button
              onClick={() => handleThemeChange('system')}
              className={`flex flex-col items-center gap-2 p-4 border rounded-lg transition-colors ${
                theme === 'system'
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary'
              }`}
            >
              <Settings size={24} />
              <span className="text-sm font-medium">System</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Preferences</h2>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Email Notifications
          </label>
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 rounded border-input"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Follow-up Reminders
          </label>
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 rounded border-input"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Weekly Reports
          </label>
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 rounded border-input"
          />
        </div>
      </div>

      <div className="pt-4">
        <Button disabled>Save Changes</Button>
      </div>
    </div>
  )
}
