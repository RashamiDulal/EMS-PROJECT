import React from 'react'
import { useAuth } from '../context/authContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="h-20 flex items-center justify-between px-10">

      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h2>
        <p className="text-gray-500 text-sm">
          Welcome back, {user?.name}
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="px-6 py-2 bg-indigo-600 text-white rounded-xl shadow-md hover:scale-105 transition-transform duration-200"
      >
        Logout
      </button>
    </div>
  )
}

export default Navbar