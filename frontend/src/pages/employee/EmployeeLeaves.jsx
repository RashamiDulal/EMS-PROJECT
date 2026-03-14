import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'

const statusColors = {
  Pending:  'bg-yellow-100 text-yellow-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700'
}

const EmployeeLeaves = () => {
  const { user } = useAuth()
  const [employee, setEmployee] = useState(null)
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    leaveType: '', startDate: '', endDate: '', reason: ''
  })

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empRes = await axios.get(`http://localhost:5000/api/employees/user/${user.id}`, { headers })
        const emp = empRes.data.employee
        setEmployee(emp)
        const leaveRes = await axios.get(`http://localhost:5000/api/leaves/${emp._id}`, { headers })
        setLeaves(leaveRes.data.leaves)
      } catch {
        setError('Failed to load leaves')
      } finally {
        setLoading(false)
      }
    }
    if (user) fetchData()
  }, [user])

  const handleSubmit = async () => {
    const { leaveType, startDate, endDate, reason } = formData
    if (!leaveType || !startDate || !endDate || !reason) return setError('All fields are required')
    try {
      const res = await axios.post('http://localhost:5000/api/leaves', {
        employeeId: employee._id, leaveType, startDate, endDate, reason
      }, { headers })
      setLeaves([res.data.leave, ...leaves])
      setShowForm(false)
      setFormData({ leaveType: '', startDate: '', endDate: '', reason: '' })
      setError('')
    } catch {
      setError('Failed to submit leave')
    }
  }

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">My Leaves</h1>
        <button onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm">
          + Apply Leave
        </button>
      </div>

      {error && <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded">{error}</p>}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {['Pending', 'Approved', 'Rejected'].map(s => (
          <div key={s} className={`rounded-xl p-4 ${statusColors[s]}`}>
            <p className="text-sm font-medium">{s}</p>
            <p className="text-2xl font-bold mt-1">{leaves.filter(l => l.status === s).length}</p>
          </div>
        ))}
      </div>

      {/* Apply Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">Apply for Leave</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Leave Type</label>
              <select name="leaveType" value={formData.leaveType}
                onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
                <option value="">Select Type</option>
                <option>Sick Leave</option>
                <option>Casual Leave</option>
                <option>Annual Leave</option>
                <option>Maternity Leave</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Start Date</label>
              <input type="date" value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">End Date</label>
              <input type="date" value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Reason</label>
              <input type="text" value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Reason for leave"
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </div>
          <button onClick={handleSubmit}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Submit Leave Request
          </button>
        </div>
      )}

      {/* Leave Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left min-w-[700px]">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">SN</th>
              <th className="px-6 py-4">Leave Type</th>
              <th className="px-6 py-4">Start Date</th>
              <th className="px-6 py-4">End Date</th>
              <th className="px-6 py-4">Reason</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {leaves.length === 0 ? (
              <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-400">No leave requests found</td></tr>
            ) : (
              leaves.map((leave, index) => (
                <tr key={leave._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4">{leave.leaveType}</td>
                  <td className="px-6 py-4">{new Date(leave.startDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{new Date(leave.endDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{leave.reason}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[leave.status]}`}>
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EmployeeLeaves