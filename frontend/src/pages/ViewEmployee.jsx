import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const ViewEmployee = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setEmployee(res.data.employee)
      } catch (err) {
        setError('Failed to load employee details')
      } finally {
        setLoading(false)
      }
    }
    fetchEmployee()
  }, [id])

  if (loading) return <div className="text-gray-500">Loading...</div>
  if (error) return <div className="text-red-500">{error}</div>
  if (!employee) return <div className="text-gray-500">Employee not found</div>

  return (
    <div className="max-w-lg bg-white rounded-xl shadow p-8">

      {/* Profile Header */}
      <div className="flex flex-col items-center gap-4 mb-8">
        <img
          src={employee.profileImage
            ? `http://localhost:5000/${employee.profileImage}`
            : `https://ui-avatars.com/api/?name=${employee.name}&size=128&background=6366f1&color=fff`
          }
          alt={employee.name}
          className="w-28 h-28 rounded-full object-cover border-4 border-indigo-100 shadow"
        />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">{employee.name}</h2>
          <p className="text-indigo-500 text-sm mt-1">{employee.department}</p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1">
        <div className="flex justify-between items-center py-3 border-b">
          <span className="text-gray-500 text-sm font-medium">Employee ID</span>
          <span className="text-gray-800 text-sm font-mono">{employee._id}</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b">
          <span className="text-gray-500 text-sm font-medium">Full Name</span>
          <span className="text-gray-800 font-semibold">{employee.name}</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b">
          <span className="text-gray-500 text-sm font-medium">Department</span>
          <span className="text-gray-800">{employee.department}</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b">
          <span className="text-gray-500 text-sm font-medium">Joined</span>
          <span className="text-gray-800">
            {new Date(employee.createdAt).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </span>
        </div>

        {/* Salary Row — clicks to salary page */}
        <div
          className="flex justify-between items-center py-3 border-b cursor-pointer hover:bg-indigo-50 rounded-lg px-2 transition-colors"
          onClick={() => navigate(`/admin-dashboard/salary/${employee._id}`)}
        >
          <span className="text-gray-500 text-sm font-medium">Salary</span>
          <span className="text-indigo-600 text-sm font-semibold">View Salary →</span>
        </div>

        {/* Leave Row */}
        <div
          className="flex justify-between items-center py-3 border-b cursor-pointer hover:bg-indigo-50 rounded-lg px-2 transition-colors"
          onClick={() => navigate(`/admin-dashboard/leaves/${employee._id}`)}
        >
       <span className="text-gray-500 text-sm font-medium">Leave</span>
       <span className="text-indigo-600 text-sm font-semibold">View Leaves →</span>
      </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-8">
        <button
          onClick={() => navigate(`/admin-dashboard/employees/edit/${employee._id}`)}
          className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Edit Employee
        </button>
        <button
          onClick={() => navigate('/admin-dashboard/employees')}
          className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default ViewEmployee