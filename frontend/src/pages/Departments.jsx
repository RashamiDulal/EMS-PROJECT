import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa'
import { MdBusiness } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

const Departments = () => {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({ name: '', description: '' })
  const [selectedDept, setSelectedDept] = useState(null)
  const [deptEmployees, setDeptEmployees] = useState([])
  const [loadingEmployees, setLoadingEmployees] = useState(false)

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }
  const navigate = useNavigate()

  useEffect(() => { fetchDepartments() }, [])

  const fetchDepartments = async () => {
    try {
      setLoading(true)
      const res = await axios.get('http://localhost:5000/api/departments', { headers })
      setDepartments(res.data.departments)
    } catch (err) {
      setError('Failed to load departments')
    } finally {
      setLoading(false)
    }
  }

  const handleViewEmployees = async (dept) => {
    setSelectedDept(dept)
    setLoadingEmployees(true)
    try {
      const res = await axios.get('http://localhost:5000/api/employees', { headers })
      const filtered = res.data.employees.filter(emp =>
        emp.department.toLowerCase() === dept.name.toLowerCase()
      )
      setDeptEmployees(filtered)
    } catch {
      setDeptEmployees([])
    } finally {
      setLoadingEmployees(false)
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!formData.name.trim()) return setError('Department name is required')
    setError('')
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/departments/${editingId}`, formData, { headers })
      } else {
        await axios.post('http://localhost:5000/api/departments', formData, { headers })
      }
      await fetchDepartments()
      setShowForm(false)
      setEditingId(null)
      setFormData({ name: '', description: '' })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save department')
    }
  }

  const handleEdit = (dept) => {
    setEditingId(dept._id)
    setFormData({ name: dept.name, description: dept.description || '' })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return
    try {
      await axios.delete(`http://localhost:5000/api/departments/${id}`, { headers })
      setDepartments(departments.filter(d => d._id !== id))
      if (selectedDept?._id === id) setSelectedDept(null)
    } catch {
      setError('Failed to delete department')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ name: '', description: '' })
    setError('')
  }

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Departments</h1>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', description: '' }) }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
        >
          <FaPlus /> Add Department
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded">
          {error}
        </p>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            {editingId ? 'Edit Department' : 'Add New Department'}
          </h2>
          <input name="name" value={formData.name} onChange={handleChange}
            placeholder="Department Name"
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
          <textarea name="description" value={formData.description} onChange={handleChange}
            placeholder="Description (optional)" rows={3}
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
          <div className="flex gap-3">
            <button onClick={handleSubmit}
              className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              {editingId ? 'Update Department' : 'Save Department'}
            </button>
            <button onClick={handleCancel}
              className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Department Cards */}
      {departments.length === 0 ? (
        <div className="text-center text-gray-400 py-12">No departments found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept) => (
            <div key={dept._id} className="bg-white rounded-xl shadow p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-indigo-100 rounded-lg text-indigo-600 text-xl">
                  <MdBusiness />
                </div>
                <h3 className="font-bold text-gray-800 text-lg">{dept.name}</h3>
              </div>

              <p className="text-gray-500 text-sm mb-4 min-h-[40px]">
                {dept.description || 'No description provided'}
              </p>

              {/* Employee Count — clickable */}
              <div
                className="flex items-center justify-between py-2 border-t cursor-pointer hover:bg-indigo-50 rounded-lg px-2 transition-colors"
                onClick={() => handleViewEmployees(dept)}
              >
                <span className="text-gray-500 text-sm">Total Employees</span>
                <span className="font-bold text-indigo-600 underline">{dept.employeeCount} →</span>
              </div>

              <div className="flex gap-2 mt-4">
                <button onClick={() => handleEdit(dept)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 text-sm">
                  <FaEdit /> Edit
                </button>
                <button onClick={() => handleDelete(dept._id)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 text-sm">
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Employees Modal */}
      {selectedDept && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col">

            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{selectedDept.name} Department</h2>
                <p className="text-gray-500 text-sm mt-1">
                  {deptEmployees.length} employee{deptEmployees.length !== 1 ? 's' : ''}
                </p>
              </div>
              <button onClick={() => setSelectedDept(null)}
                className="text-gray-400 hover:text-gray-600 text-xl">
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto flex-1 p-6">
              {loadingEmployees ? (
                <p className="text-gray-500 text-center">Loading...</p>
              ) : deptEmployees.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No employees in this department</p>
              ) : (
                <div className="space-y-3">
                  {deptEmployees.map((emp, index) => (
                    <div key={emp._id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-indigo-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className="text-gray-400 text-sm w-6">{index + 1}</span>
                        <img
                          src={emp.profileImage
                            ? `http://localhost:5000/${emp.profileImage}`
                            : `https://ui-avatars.com/api/?name=${emp.name}&background=6366f1&color=fff`
                          }
                          alt={emp.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold text-gray-800">{emp.name}</p>
                          <p className="text-gray-400 text-xs">{emp.department}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedDept(null)
                          navigate(`/admin-dashboard/employees/view/${emp._id}`)
                        }}
                        className="text-indigo-600 text-sm hover:underline"
                      >
                        View →
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default Departments