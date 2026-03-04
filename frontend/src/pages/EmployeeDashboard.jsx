import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FaPlus, FaEye, FaEdit, FaTrash } from 'react-icons/fa'

const EmployeeDashboard = () => {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const res = await axios.get('http://localhost:5000/api/employees', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEmployees(res.data.employees)
    } catch (err) {
      setError('Failed to load employees')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchEmployees() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/api/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEmployees(employees.filter(emp => emp._id !== id))
    } catch (err) {
      alert('Failed to delete employee')
    }
  }

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
        <button
          onClick={() => navigate('/admin-dashboard/employees/add')}
          className="flex items-center gap-2 px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
        >
          <FaPlus /> Add Employee
        </button>
      </div>

      {/* Search */}
      <div className="max-w-sm">
        <input
          type="text"
          placeholder="Search by name..."
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* States */}
      {loading && <p className="text-gray-500">Loading employees...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && filteredEmployees.length === 0 && (
        <p className="text-gray-400">No employees found.</p>
      )}

      {/* Table */}
      {!loading && filteredEmployees.length > 0 && (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
              <tr>
                <th className="px-6 py-4">SN</th>
                <th className="px-6 py-4">Profile</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredEmployees.map((emp, index) => (
                <tr key={emp._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4">
                    <img
                      src={emp.profileImage
                        ? `http://localhost:5000/${emp.profileImage}`
                        : 'https://ui-avatars.com/api/?name=' + emp.name}
                      alt={emp.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium">{emp.name}</td>
                  <td className="px-6 py-4">{emp.department}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => navigate(`/admin-dashboard/employees/view/${emp._id}`)} className="text-blue-600 hover:scale-110"><FaEye /></button>
                      <button onClick={() => navigate(`/admin-dashboard/employees/edit/${emp._id}`)} className="text-green-600 hover:scale-110"><FaEdit /></button>
                      <button onClick={() => handleDelete(emp._id)} className="text-red-600 hover:scale-110"><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default EmployeeDashboard