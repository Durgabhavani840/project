'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    // Mock data for now
    setProducts([
      {
        id: 1,
        name: 'Handwoven Basket',
        description: 'Beautifully crafted basket using traditional weaving techniques.',
        price: 45.00,
        image: '/placeholder.jpg',
        artisan: 'Maria Gonzalez',
        category: 'Baskets'
      },
      {
        id: 2,
        name: 'Ceramic Vase',
        description: 'Hand-thrown ceramic vase with traditional patterns.',
        price: 75.00,
        image: '/placeholder.jpg',
        artisan: 'Juan Rodriguez',
        category: 'Ceramics'
      },
      {
        id: 3,
        name: 'Beaded Necklace',
        description: 'Intricate beaded necklace made with authentic tribal beads.',
        price: 35.00,
        image: '/placeholder.jpg',
        artisan: 'Ana Silva',
        category: 'Jewelry'
      }
    ])
    setLoading(false)
  }

  if (loading) {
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
              <Link href="/" className="text-xl font-bold text-gray-900">Handicraft Marketplace</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin" className="text-gray-700 hover:text-gray-900">Sign In</Link>
              <Link href="/auth/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Sign Up</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Handcrafted Products</h1>
            <p className="mt-2 text-lg text-gray-600">Discover authentic handicrafts from tribal artisans around the world.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white overflow-hidden shadow rounded-lg">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-indigo-600">${product.price}</span>
                    <span className="text-sm text-gray-500">{product.category}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">By {product.artisan}</p>
                  <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-200">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}