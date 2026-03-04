import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdDashboard, MdPeople, MdBusiness, MdEventNote, MdSettings } from 'react-icons/md'

const AdminSidebar = () => {

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
      isActive
        ? 'bg-indigo-600 text-white shadow-lg'
        : 'text-gray-600 hover:bg-indigo-50'
    }`

  return (
    <div className="w-72 h-screen fixed left-0 top-0 bg-white/70 backdrop-blur-lg border-r shadow-sm">

      <div className="h-20 flex items-center px-8 border-b">
        <h1 className="text-2xl font-bold text-indigo-600">
          EMS Admin
        </h1>
      </div>

      <nav className="px-6 py-8 space-y-3">
        <NavLink to="/admin-dashboard" end className={linkClass}>
          <MdDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/admin-dashboard/employees" className={linkClass}>
          <MdPeople size={20} />
          Employees
        </NavLink>

        <NavLink to="/admin-dashboard/departments" className={linkClass}>
          <MdBusiness size={20} />
          Departments
        </NavLink>

        <NavLink to="/admin-dashboard/leaves" className={linkClass}>
          <MdEventNote size={20} />
          Leaves
        </NavLink>

        <NavLink to="/admin-dashboard/settings" className={linkClass}>
          <MdSettings size={20} />
          Settings
        </NavLink>
      </nav>

    </div>
  )
}

export default AdminSidebar