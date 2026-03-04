import React from 'react'
import { useNavigate } from 'react-router-dom'

const Unauthorized = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-500">403</h1>
      <p className="text-xl text-gray-700 mt-2">Access Denied</p>
      <p className="text-gray-500 mt-1">You don't have permission to view this page.</p>
      <button
        onClick={() => navigate('/login')}
        className="mt-6 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
      >
        Back to Login
      </button>
    </div>
  )
}

export default Unauthorized