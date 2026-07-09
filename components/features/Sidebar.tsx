'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setSidebarOpen, toggleSidebar } from '@/store/slices/uiSlice'
import { Menu, X, BarChart3, MessageSquare, Settings, LogOut } from 'lucide-react'
import { logoutUser } from '@/store/slices/authSlice'
import { useRouter } from 'next/navigation'
import { BrandLogo } from '@/components/features/BrandLogo'

const navItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
  },
  {
    name: 'Log Interaction',
    href: '/interactions/new',
    icon: MessageSquare,
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { sidebarOpen } = useAppSelector((state) => state.ui)
  const { user } = useAppSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logoutUser())
    router.push('/login')
  }

  return (
    <>
      <button
        onClick={() => dispatch(toggleSidebar())}
        className="fixed left-4 top-4 z-50 lg:hidden p-2 rounded-md bg-card border border-border hover:bg-secondary"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={() => dispatch(setSidebarOpen(false))}
          className="fixed inset-0 z-30 bg-background/70 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-6 h-full flex flex-col overflow-y-auto">
          <Link href="/dashboard" className="mb-8 block">
            <BrandLogo size="md" tone="sidebar" />
          </Link>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive =
                pathname === item.href ||
                (item.href === '/interactions/new' &&
                  pathname.startsWith('/interactions'))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  }`}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      dispatch(setSidebarOpen(false))
                    }
                  }}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="border-t border-sidebar-border pt-4 mt-4">
            <div className="mb-4 px-4 py-2">
              <p className="text-sm text-sidebar-foreground">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-sidebar-accent-foreground">
                {user?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
