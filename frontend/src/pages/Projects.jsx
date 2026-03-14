import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa'

const statusColors = {
  Active:    'bg-green-100 text-green-700',
  Completed: 'bg-blue-100 text-blue-700',
  'On Hold': 'bg-yellow-100 text-yellow-700'
}

const priorityColors = {
  Low:    'bg-gray-100 text-gray-600',
  Medium: 'bg-orange-100 text-orange-600',
  High:   'bg-red-100 text-red-600'
}

const emptyForm = {
  name: '', description: '', assignedTo: [],
  deadline: '', status: 'Active', priority: 'Medium'
}

const Projects = () => {
  const [projects, setProjects] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [filter, setFilter] = useState('All')

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [projRes, empRes] = await Promise.all([
        axios.get('http://localhost:5000/api/projects', { headers }),
        axios.get('http://localhost:5000/api/employees', { headers })
      ])
      setProjects(projRes.data.projects)
      setEmployees(empRes.data.employees)
    } catch {
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleAssign = (empId) => {
    const already = formData.assignedTo.includes(empId)
    setFormData({
      ...formData,
      assignedTo: already
        ? formData.assignedTo.filter(id => id !== empId)
        : [...formData.assignedTo, empId]
    })
  }

  const handleSubmit = async () => {
    if (!formData.name.trim()) return setError('Project name is required')
    setError('')
    try {
      if (editingId) {
        const res = await axios.put(`http://localhost:5000/api/projects/${editingId}`, formData, { headers })
        setProjects(projects.map(p => p._id === editingId ? res.data.project : p))
      } else {
        const res = await axios.post('http://localhost:5000/api/projects', formData, { headers })
        setProjects([res.data.project, ...projects])
      }
      setShowForm(false)
      setEditingId(null)
      setFormData(emptyForm)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save project')
    }
  }

  const handleEdit = (proj) => {
    setEditingId(proj._id)
    setFormData({
      name: proj.name,
      description: proj.description,
      assignedTo: proj.assignedTo.map(e => e._id),
      deadline: proj.deadline ? proj.deadline.split('T')[0] : '',
      status: proj.status,
      priority: proj.priority
    })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return
    try {
      await axios.delete(`http://localhost:5000/api/projects/${id}`, { headers })
      setProjects(projects.filter(p => p._id !== id))
    } catch {
      setError('Failed to delete')
    }
  }

  const handleMarkComplete = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/projects/${id}`, { status: 'Completed' }, { headers })
      setProjects(projects.map(p => p._id === id ? res.data.project : p))
    } catch {
      setError('Failed to update')
    }
  }

  const filtered = filter === 'All' ? projects : projects.filter(p => p.status === filter)

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); setFormData(emptyForm) }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
        >
          <FaPlus /> Add Project
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded">
          {error}
        </p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {['All', 'Active', 'Completed', 'On Hold'].map(s => (
          <button key={s}
            onClick={() => setFilter(s)}
            className={`rounded-xl p-4 text-left transition-all ${
              filter === s ? 'ring-2 ring-indigo-500' : ''
            } ${s === 'All' ? 'bg-indigo-50 text-indigo-700' : s === 'Active' ? 'bg-green-50 text-green-700' : s === 'Completed' ? 'bg-blue-50 text-blue-700' : 'bg-yellow-50 text-yellow-700'}`}
          >
            <p className="text-sm font-medium">{s}</p>
            <p className="text-2xl font-bold mt-1">
              {s === 'All' ? projects.length : projects.filter(p => p.status === s).length}
            </p>
          </button>
        ))}
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            {editingId ? 'Edit Project' : 'Add New Project'}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <input name="name" value={formData.name} onChange={handleChange}
              placeholder="Project Name"
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            <input name="deadline" type="date" value={formData.deadline} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
            <select name="status" value={formData.status} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              <option>Active</option>
              <option>Completed</option>
              <option>On Hold</option>
            </select>
            <select name="priority" value={formData.priority} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <textarea name="description" value={formData.description} onChange={handleChange}
              placeholder="Description (optional)" rows={3}
              className="col-span-2 w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
          </div>

          {/* Assign Employees */}
          <div>
            <p className="text-sm text-gray-500 mb-2">Assign Employees</p>
            <div className="flex flex-wrap gap-2">
              {employees.map(emp => (
                <button key={emp._id} type="button" onClick={() => handleAssign(emp._id)}
                  className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                    formData.assignedTo.includes(emp._id)
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                  }`}>
                  {emp.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={handleSubmit}
              className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              {editingId ? 'Update Project' : 'Save Project'}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); setFormData(emptyForm) }}
              className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <div className="text-center text-gray-400 py-12">No projects found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(proj => (
            <div key={proj._id} className="bg-white rounded-xl shadow p-6 space-y-4 hover:shadow-md transition-shadow">

              {/* Top */}
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-gray-800 text-lg">{proj.name}</h3>
                <div className="flex gap-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${priorityColors[proj.priority]}`}>
                    {proj.priority}
                  </span>
                </div>
              </div>

              <p className="text-gray-500 text-sm">{proj.description || 'No description'}</p>

              {/* Status */}
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[proj.status]}`}>
                {proj.status}
              </span>

              {/* Deadline */}
              {proj.deadline && (
                <p className="text-gray-400 text-xs">
                  📅 Deadline: {new Date(proj.deadline).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric'
                  })}
                </p>
              )}

              {/* Assigned Employees */}
              {proj.assignedTo?.length > 0 && (
                <div>
                  <p className="text-xs text-gray-400 mb-1">Assigned to:</p>
                  <div className="flex flex-wrap gap-1">
                    {proj.assignedTo.map(emp => (
                      <span key={emp._id} className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs rounded-full">
                        {emp.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t">
                {proj.status !== 'Completed' && (
                  <button onClick={() => handleMarkComplete(proj._id)}
                    className="flex-1 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 text-xs font-medium">
                    ✓ Mark Complete
                  </button>
                )}
                <button onClick={() => handleEdit(proj)}
                  className="py-2 px-3 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 text-xs">
                  <FaEdit />
                </button>
                <button onClick={() => handleDelete(proj._id)}
                  className="py-2 px-3 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 text-xs">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Projects