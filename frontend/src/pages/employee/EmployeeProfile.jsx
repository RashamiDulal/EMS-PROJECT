import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'

const EmployeeProfile = () => {
  const { user } = useAuth()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/employees/user/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setEmployee(res.data.employee)
      } catch {
        console.error('Failed to load profile')
      } finally {
        setLoading(false)
      }
    }
    if (user) fetch()
  }, [user])

  if (loading) return <div className="text-gray-500">Loading...</div>
  if (!employee) return <div className="text-gray-400">Profile not found. Ask admin to link your account.</div>

  return (
    <div className="max-w-lg bg-white rounded-xl shadow p-8">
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
          <p className="text-indigo-500 text-sm">{employee.department}</p>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500 text-sm">Employee ID</span>
          <span className="text-gray-800 text-sm font-mono">{employee._id}</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500 text-sm">Full Name</span>
          <span className="text-gray-800 font-semibold">{employee.name}</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500 text-sm">Department</span>
          <span className="text-gray-800">{employee.department}</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500 text-sm">Joined</span>
          <span className="text-gray-800">
            {new Date(employee.createdAt).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </span>
        </div>
      </div>
    </div>
  )
}

export default EmployeeProfile