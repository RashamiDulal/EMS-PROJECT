import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const EmployeeSalary = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [salaries, setSalaries] = useState([])
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    basicSalary: '', allowances: '', deductions: '', payDate: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token')
        const [empRes, salRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/employees/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get(`http://localhost:5000/api/salary/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        ])
        setEmployee(empRes.data.employee)
        setSalaries(salRes.data.salaries)
      } catch (err) {
        setError('Failed to load salary data')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!formData.basicSalary || !formData.payDate) {
      return setError('Basic salary and pay date are required')
    }
    try {
      const token = localStorage.getItem('token')
      const res = await axios.post('http://localhost:5000/api/salary', {
        employeeId: id,
        basicSalary: Number(formData.basicSalary),
        allowances:  Number(formData.allowances || 0),
        deductions:  Number(formData.deductions || 0),
        payDate: formData.payDate
      }, { headers: { Authorization: `Bearer ${token}` } })

      setSalaries([res.data.salary, ...salaries])
      setShowForm(false)
      setFormData({ basicSalary: '', allowances: '', deductions: '', payDate: '' })
      setError('')
    } catch {
      setError('Failed to add salary record')
    }
  }

  const handleDelete = async (salaryId) => {
    if (!window.confirm('Delete this salary record?')) return
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/api/salary/${salaryId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSalaries(salaries.filter(s => s._id !== salaryId))
    } catch {
      setError('Failed to delete')
    }
  }

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Salary Records</h1>
          {employee && (
            <div className="flex items-center gap-3 mt-2">
              <img
                src={employee.profileImage
                  ? `http://localhost:5000/${employee.profileImage}`
                  : `https://ui-avatars.com/api/?name=${employee.name}&background=6366f1&color=fff`
                }
                alt={employee.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <p className="text-gray-800 font-semibold">{employee.name}</p>
                <p className="text-gray-400 text-xs">{employee.department} · ID: {employee._id}</p>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm">
            + Add Salary
          </button>
          <button onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm">
            Back
          </button>
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded">
          {error}
        </p>
      )}

      {/* Add Salary Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">Add Salary Record</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Basic Salary</label>
              <input name="basicSalary" type="number" value={formData.basicSalary}
                onChange={handleChange} placeholder="e.g. 50000"
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Allowances</label>
              <input name="allowances" type="number" value={formData.allowances}
                onChange={handleChange} placeholder="e.g. 5000"
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Deductions</label>
              <input name="deductions" type="number" value={formData.deductions}
                onChange={handleChange} placeholder="e.g. 2000"
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Pay Date</label>
              <input name="payDate" type="date" value={formData.payDate}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </div>
          <button onClick={handleSubmit}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Save Salary Record
          </button>
        </div>
      )}

      {/* Salary Table — horizontal scroll enabled */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">SN</th>
              <th className="px-6 py-4">Employee Name</th>
              <th className="px-6 py-4">Basic Salary</th>
              <th className="px-6 py-4">Allowances</th>
              <th className="px-6 py-4">Deductions</th>
              <th className="px-6 py-4">Net Salary</th>
              <th className="px-6 py-4">Pay Date</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {salaries.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-6 py-8 text-center text-gray-400">
                  No salary records found
                </td>
              </tr>
            ) : (
              salaries.map((sal, index) => (
                <tr key={sal._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4 font-medium">{employee?.name}</td>
                  <td className="px-6 py-4">${sal.basicSalary.toLocaleString()}</td>
                  <td className="px-6 py-4 text-green-600">+${sal.allowances.toLocaleString()}</td>
                  <td className="px-6 py-4 text-red-500">-${sal.deductions.toLocaleString()}</td>
                  <td className="px-6 py-4 font-bold text-indigo-600">${sal.netSalary.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    {new Date(sal.payDate).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'short', day: 'numeric'
                    })}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => handleDelete(sal._id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium">
                      Delete
                    </button>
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

export default EmployeeSalary