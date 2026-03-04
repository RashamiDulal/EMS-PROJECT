import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/AdminSidebar'
import Navbar from '../components/Navbar'

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100">

      <AdminSidebar />

      <div className="ml-72 flex flex-col min-h-screen">

        <Navbar />

        <main className="flex-1 p-10">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default AdminDashboard