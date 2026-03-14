import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { MdPeople, MdBusiness, MdFolderOpen } from 'react-icons/md'
import { FaFileAlt, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa'

const SummaryCard = ({ icon, label, value, bgColor }) => (
  <div className="flex items-center gap-5 bg-white rounded-lg shadow-sm p-5 border border-gray-100 hover:shadow-md transition-shadow">
    <div className={`${bgColor} p-3 rounded-lg text-white text-xl flex-shrink-0`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-sm mb-1">{label}</p>
      <p className="text-gray-800 text-2xl font-bold">{value}</p>
    </div>
  </div>
)

const AdminSummary = () => {
  const [stats, setStats] = useState({
    employees: 0, departments: 0, projects: 0,
    leaveApplied: 0, leaveApproved: 0, leavePending: 0, leaveRejected: 0
  })

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [empRes, deptRes, projRes, leaveRes] = await Promise.all([
          axios.get('http://localhost:5000/api/employees', { headers }),
          axios.get('http://localhost:5000/api/departments', { headers }),
          axios.get('http://localhost:5000/api/projects', { headers }),
          axios.get('http://localhost:5000/api/leaves', { headers })
        ])
        const leaves = leaveRes.data.leaves
        setStats({
          employees:     empRes.data.employees.length,
          departments:   deptRes.data.departments.length,
          projects:      projRes.data.projects.length,
          leaveApplied:  leaves.length,
          leaveApproved: leaves.filter(l => l.status === 'Approved').length,
          leavePending:  leaves.filter(l => l.status === 'Pending').length,
          leaveRejected: leaves.filter(l => l.status === 'Rejected').length
        })
      } catch (err) {
        console.error('Failed to load stats')
      }
    }
    fetchStats()
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
        <p className="text-gray-400 text-sm mt-1">Here's what's happening in your company today.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <SummaryCard icon={<MdPeople />}      label="Total Employees"   value={stats.employees}   bgColor="bg-teal-500" />
        <SummaryCard icon={<MdBusiness />}    label="Total Departments" value={stats.departments} bgColor="bg-yellow-500" />
        <SummaryCard icon={<MdFolderOpen />}  label="Total Projects"    value={stats.projects}    bgColor="bg-indigo-500" />
      </div>

      {/* Leave Details */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Leave Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SummaryCard icon={<FaFileAlt />}     label="Leave Applied"  value={stats.leaveApplied}  bgColor="bg-teal-500" />
          <SummaryCard icon={<FaCheckCircle />} label="Leave Approved" value={stats.leaveApproved} bgColor="bg-green-500" />
          <SummaryCard icon={<FaClock />}       label="Leave Pending"  value={stats.leavePending}  bgColor="bg-yellow-500" />
          <SummaryCard icon={<FaTimesCircle />} label="Leave Rejected" value={stats.leaveRejected} bgColor="bg-red-500" />
        </div>
      </div>
    </div>
  )
}

export default AdminSummary