'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/auth/signin')
      return
    }

    // Redirect based on role
    switch (session.user.role) {
      case 'ADMIN':
        router.push('/admin/dashboard')
        break
      case 'ARTISAN':
        router.push('/artisan/dashboard')
        break
      case 'CUSTOMER':
        router.push('/customer/dashboard')
        break
      case 'CONSULTANT':
        router.push('/consultant/dashboard')
        break
      default:
        router.push('/')
    }
  }, [session, status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return null
}