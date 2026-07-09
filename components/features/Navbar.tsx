'use client'

import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { removeNotification } from '@/store/slices/uiSlice'
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'
import { BrandLogo } from '@/components/features/BrandLogo'

export function Navbar() {
  const { notifications } = useAppSelector((state) => state.ui)
  const dispatch = useAppDispatch()

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} className="text-green-500" />
      case 'error':
        return <AlertCircle size={20} className="text-red-500" />
      case 'warning':
        return <AlertTriangle size={20} className="text-yellow-500" />
      default:
        return <Info size={20} className="text-blue-500" />
    }
  }

  return (
    <nav className="fixed top-0 right-0 left-0 lg:left-64 bg-card border-b border-border h-16 flex items-center px-6 z-20">
      <div className="ml-12 lg:ml-0 lg:hidden">
        <BrandLogo size="sm" />
      </div>
      <div className="flex-1" />
      
      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="fixed top-20 right-4 space-y-2 max-w-sm">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-card border border-border rounded-lg p-4 shadow-lg flex items-start gap-3 animate-in fade-in slide-in-from-right-4 duration-300"
            >
              {getIcon(notification.type)}
              <div className="flex-1">
                <p className="text-sm text-foreground">{notification.message}</p>
              </div>
              <button
                onClick={() => dispatch(removeNotification(notification.id))}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </nav>
  )
}
