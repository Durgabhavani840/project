'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function ConsultantDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [pendingReviews, setPendingReviews] = useState([])

  useEffect(() => {
    if (status === 'loading') return
    if (!session || session.user.role !== 'CONSULTANT') {
      router.push('/')
      return
    }

    // Fetch pending content reviews
    fetchPendingReviews()
  }, [session, status, router])

  const fetchPendingReviews = async () => {
    // Mock data
    setPendingReviews([
      { id: 1, type: 'Product', title: 'Traditional Beaded Necklace', status: 'Pending Review' },
      { id: 2, type: 'Product', title: 'Hand-carved Wooden Mask', status: 'Pending Review' },
    ])
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Cultural Consultant Dashboard</h1>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700">Welcome, {session?.user?.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Content Review</h2>
            <p className="mt-1 text-sm text-gray-600">Ensure content accurately represents traditional crafts and heritage.</p>
          </div>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {pendingReviews.map((item) => (
                <li key={item.id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-indigo-600 truncate">{item.title}</p>
                      <div className="ml-2 flex-shrink-0 flex">
                        <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          {item.status}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">Type: {item.type}</p>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                        <button className="text-green-600 hover:text-green-900 mr-4">Approve</button>
                        <button className="text-red-600 hover:text-red-900 mr-4">Reject</button>
                        <button className="text-indigo-600 hover:text-indigo-900">Review</button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900">Cultural Guidelines</h3>
            <div className="mt-4 bg-white shadow overflow-hidden sm:rounded-md">
              <div className="px-4 py-5 sm:p-6">
                <div className="text-sm text-gray-500">
                  <p className="mb-4">
                    As a Cultural Consultant, your role is crucial in maintaining the authenticity and cultural significance of the handicrafts featured on our platform.
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Verify that product descriptions accurately reflect traditional crafting techniques</li>
                    <li>Ensure cultural heritage information is respectful and accurate</li>
                    <li>Flag any content that may misrepresent indigenous cultures or traditions</li>
                    <li>Provide feedback to artisans on cultural authenticity</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}