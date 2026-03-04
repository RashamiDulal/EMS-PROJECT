import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const EditEmployee = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: '', department: '' })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const { name, department, profileImage } = res.data.employee
        setFormData({ name, department })
        if (profileImage) setPreview(`http://localhost:5000/${profileImage}`)
      } catch {
        setError('Failed to load employee')
      }
    }
    fetchEmployee()
  }, [id])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) { setImage(file); setPreview(URL.createObjectURL(file)) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!formData.name.trim()) return setError('Name is required')
    if (!formData.department.trim()) return setError('Department is required')

    try {
      setLoading(true)
      const data = new FormData()
      data.append('name', formData.name)
      data.append('department', formData.department)
      if (image) data.append('profileImage', image)

      const token = localStorage.getItem('token')
      await axios.put(`http://localhost:5000/api/employees/${id}`, data, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      })
      navigate('/admin-dashboard/employees')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update employee')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl bg-white p-8 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-6">Edit Employee</h2>

      {error && (
        <p className="text-red-500 text-sm mb-4 bg-red-50 border border-red-200 px-3 py-2 rounded">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 overflow-hidden flex items-center justify-center bg-gray-50">
            {preview
              ? <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              : <span className="text-gray-400 text-xs">No image</span>
            }
          </div>
          <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
        </div>

        <input name="name" value={formData.name} onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Full Name" />

        <input name="department" value={formData.department} onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Department" />

        <button onClick={handleSubmit} disabled={loading}
          className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
          {loading ? 'Updating...' : 'Update Employee'}
        </button>
      </div>
    </div>
  )
}

export default EditEmployee