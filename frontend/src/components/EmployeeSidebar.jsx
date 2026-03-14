import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdDashboard, MdPerson, MdEventNote, MdAttachMoney, MdFolderOpen } from 'react-icons/md'

const EmployeeSidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium ${
      isActive
        ? 'bg-teal-600 text-white'
        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
    }`

  return (
    <div className="w-64 h-screen bg-gray-900 flex flex-col fixed left-0 top-0 z-10">
      <div className="h-16 bg-teal-700 flex items-center px-6">
        <h1 className="text-white text-xl font-bold italic tracking-wide">
          Employee <span className="text-teal-300">MS</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 py-5 space-y-1">
        <NavLink to="/employee-dashboard" end className={linkClass}>
          <MdDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/employee-dashboard/profile" className={linkClass}>
          <MdPerson size={18} />
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/employee-dashboard/leaves" className={linkClass}>
          <MdEventNote size={18} />
          <span>My Leaves</span>
        </NavLink>

        <NavLink to="/employee-dashboard/salary" className={linkClass}>
          <MdAttachMoney size={18} />
          <span>My Salary</span>
        </NavLink>

        <NavLink to="/employee-dashboard/projects" className={linkClass}>
          <MdFolderOpen size={18} />
          <span>My Projects</span>
        </NavLink>
      </nav>
    </div>
  )
}

export default EmployeeSidebar