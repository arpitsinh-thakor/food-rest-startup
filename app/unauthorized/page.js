

import Link from 'next/link'
import React from 'react'

const UnauthorizedPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600 mb-4">Unauthorized Access</h1>
      <p className="text-lg text-gray-700 mb-6">You do not have permission to view this page.</p>
      <Link href="/" className="text-blue-500 hover:underline">
        Go back to Home
        </Link>
    </div>
  )
}

export default UnauthorizedPage