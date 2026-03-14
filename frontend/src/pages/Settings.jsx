import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/authContext'

const Settings = () => {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      return setError('All fields are required')
    }
    if (formData.newPassword.length < 6) {
      return setError('New password must be at least 6 characters')
    }
    if (formData.newPassword !== formData.confirmPassword) {
      return setError('New passwords do not match')
    }
    if (formData.currentPassword === formData.newPassword) {
      return setError('New password must be different from current password')
    }

    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      await axios.put(
        'http://localhost:5000/api/settings/change-password',
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setSuccess('Password changed successfully!')
      setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to change password')
    } finally {
      setLoading(false)
    }
  }

  const PasswordInput = ({ name, placeholder, show, onToggle }) => (
    <div className="relative">
      <input
        name={name}
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={formData[name]}
        onChange={handleChange}
        className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none pr-12"
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  )

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your account settings</p>
      </div>

      {/* User Info Card */}
      <div className="bg-white rounded-xl shadow p-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-gray-800 font-bold text-lg">{user?.name}</p>
          <p className="text-gray-400 text-sm capitalize">{user?.role}</p>
        </div>
      </div>

      {/* Change Password Card */}
      <div className="bg-white rounded-xl shadow p-6 max-w-md">
        <h2 className="text-lg font-bold text-gray-800 mb-1">Change Password</h2>
        <p className="text-gray-400 text-sm mb-6">Make sure your new password is strong and secure</p>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded-lg mb-4">
            {error}
          </p>
        )}
        {success && (
          <p className="text-green-600 text-sm bg-green-50 border border-green-200 px-3 py-2 rounded-lg mb-4">
            ✅ {success}
          </p>
        )}

        <div className="space-y-4">
          <PasswordInput
            name="currentPassword"
            placeholder="Current Password"
            show={showCurrent}
            onToggle={() => setShowCurrent(!showCurrent)}
          />
          <PasswordInput
            name="newPassword"
            placeholder="New Password"
            show={showNew}
            onToggle={() => setShowNew(!showNew)}
          />
          <PasswordInput
            name="confirmPassword"
            placeholder="Confirm New Password"
            show={showConfirm}
            onToggle={() => setShowConfirm(!showConfirm)}
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </div>

    </div>
  )
}

export default Settings