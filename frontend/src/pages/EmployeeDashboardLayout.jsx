import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import EmployeeSidebar from '../components/EmployeeSidebar'
import { useAuth } from '../context/authContext'

const EmployeeDashboardLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100">
      <EmployeeSidebar />
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Navbar */}
        <div className="h-16 bg-teal-600 flex items-center justify-between px-6 shadow-md">
          <h2 className="text-white font-semibold text-lg">Welcome, {user?.name}</h2>
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-white text-teal-600 font-semibold text-sm rounded-lg hover:bg-teal-50"
          >
            Logout
          </button>
        </div>
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default EmployeeDashboardLayout