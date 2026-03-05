import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const statusColors = {
  Pending:  'bg-yellow-100 text-yellow-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700'
}

const Leaves = () => {
  const { employeeId } = useParams()
  const [leaves, setLeaves] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    employeeId: '', leaveType: '', startDate: '', endDate: '', reason: ''
  })

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => { fetchData() }, [employeeId])

  const fetchData = async () => {
    try {
      const [leavesRes, empRes] = await Promise.all([
        axios.get(
          employeeId
            ? `http://localhost:5000/api/leaves/${employeeId}`
            : 'http://localhost:5000/api/leaves',
          { headers }
        ),
        axios.get('http://localhost:5000/api/employees', { headers })
      ])
      setLeaves(leavesRes.data.leaves)
      setEmployees(empRes.data.employees)
    } catch (err) {
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    const { employeeId: empId, leaveType, startDate, endDate, reason } = formData
    if (!empId || !leaveType || !startDate || !endDate || !reason) {
      return setError('All fields are required')
    }
    try {
      await axios.post('http://localhost:5000/api/leaves', formData, { headers })
      setShowForm(false)
      setFormData({ employeeId: '', leaveType: '', startDate: '', endDate: '', reason: '' })
      setError('')
      fetchData()
    } catch (err) {
      setError('Failed to apply leave')
    }
  }

  const handleStatus = async (id, status) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/leaves/${id}`, { status }, { headers })
      setLeaves(leaves.map(l => l._id === id ? res.data.leave : l))
    } catch {
      setError('Failed to update status')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this leave request?')) return
    try {
      await axios.delete(`http://localhost:5000/api/leaves/${id}`, { headers })
      setLeaves(leaves.filter(l => l._id !== id))
    } catch {
      setError('Failed to delete')
    }
  }

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          {employeeId ? 'Employee Leave Records' : 'Leave Management'}
        </h1>
        {/* Only show Apply Leave button on the full leaves page */}
        {!employeeId && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
          >
            + Apply Leave
          </button>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded">
          {error}
        </p>
      )}

      {/* Apply Leave Form — only on full leaves page */}
      {showForm && !employeeId && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">Apply for Leave</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Employee</label>
              <select name="employeeId" value={formData.employeeId} onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp._id} value={emp._id}>{emp.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Leave Type</label>
              <select name="leaveType" value={formData.leaveType} onChange={handleChange}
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
              <input name="startDate" type="date" value={formData.startDate}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">End Date</label>
              <input name="endDate" type="date" value={formData.endDate}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>

            <div className="col-span-2">
              <label className="text-sm text-gray-500 mb-1 block">Reason</label>
              <textarea name="reason" value={formData.reason} onChange={handleChange}
                rows={3} placeholder="Enter reason for leave..."
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
            </div>
          </div>
          <button onClick={handleSubmit}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Submit Leave Request
          </button>
        </div>
      )}

      {/* Leave Stats */}
      <div className="grid grid-cols-3 gap-4">
        {['Pending', 'Approved', 'Rejected'].map(status => (
          <div key={status} className={`rounded-xl p-4 ${statusColors[status]}`}>
            <p className="text-sm font-medium">{status}</p>
            <p className="text-2xl font-bold mt-1">
              {leaves.filter(l => l.status === status).length}
            </p>
          </div>
        ))}
      </div>

      {/* Leaves Table — horizontal scroll */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left min-w-[900px]">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">SN</th>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Leave Type</th>
              <th className="px-6 py-4">Start Date</th>
              <th className="px-6 py-4">End Date</th>
              <th className="px-6 py-4">Reason</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {leaves.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-6 py-8 text-center text-gray-400">
                  No leave requests found
                </td>
              </tr>
            ) : (
              leaves.map((leave, index) => (
                <tr key={leave._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4 font-medium">
                    {leave.employeeId?.name || employees.find(e => e._id === leave.employeeId)?.name || 'N/A'}
                    <p className="text-xs text-gray-400">{leave.employeeId?.department}</p>
                  </td>
                  <td className="px-6 py-4">{leave.leaveType}</td>
                  <td className="px-6 py-4">
                    {new Date(leave.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(leave.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate">{leave.reason}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[leave.status]}`}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center gap-2">
                      {leave.status === 'Pending' && (
                        <>
                          <button onClick={() => handleStatus(leave._id, 'Approved')}
                            className="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600">
                            Approve
                          </button>
                          <button onClick={() => handleStatus(leave._id, 'Rejected')}
                            className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                            Reject
                          </button>
                        </>
                      )}
                      <button onClick={() => handleDelete(leave._id)}
                        className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded hover:bg-gray-300">
                        Delete
                      </button>
                    </div>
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

export default Leaves