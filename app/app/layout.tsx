'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const supabase = createClient()
        
        console.log('[v0] Checking auth in layout...')
        
        // Give Supabase time to restore session from cookies
        await new Promise(resolve => setTimeout(resolve, 100))
        
        const {
          data: { session },
        } = await supabase.auth.getSession()

        console.log('[v0] Session check result:', session?.user?.email || 'No session')

        if (session) {
          setIsAuthenticated(true)
          setIsChecking(false)
        } else {
          console.log('[v0] No session found, redirecting to login')
          setIsChecking(false)
          router.push('/auth/login')
        }
      } catch (err) {
        console.error('[v0] Auth check error:', err)
        setIsChecking(false)
        router.push('/auth/login')
      }
    }

    checkAuth()

    // Subscribe to auth state changes
    const supabase = createClient()
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('[v0] Auth state changed:', event, session?.user?.email)
      if (event === 'SIGNED_OUT' || !session) {
        setIsAuthenticated(false)
        router.push('/auth/login')
      } else if (event === 'SIGNED_IN') {
        setIsAuthenticated(true)
      }
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [router])

  // Show loading state while checking auth
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Only render children if authenticated
  if (isAuthenticated) {
    return <>{children}</>
  }

  return null
}
