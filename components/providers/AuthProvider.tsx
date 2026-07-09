'use client'

import { useEffect, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAppSelector } from '@/store/hooks'

const publicRoutes = ['/login', '/register']

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (!user && !publicRoutes.includes(pathname) && !pathname.startsWith('/(auth)')) {
      router.push('/login')
    }
  }, [user, pathname, router])

  return <>{children}</>
}
