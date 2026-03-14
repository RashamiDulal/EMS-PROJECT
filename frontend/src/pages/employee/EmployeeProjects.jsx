import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'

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

const EmployeeProjects = () => {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empRes = await axios.get(`http://localhost:5000/api/employees/user/${user.id}`, { headers })
        const emp = empRes.data.employee
        const projRes = await axios.get('http://localhost:5000/api/projects', { headers })
        const assigned = projRes.data.projects.filter(p =>
          p.assignedTo?.some(e => e._id === emp._id)
        )
        setProjects(assigned)
      } catch {
        setError('Failed to load projects')
      } finally {
        setLoading(false)
      }
    }
    if (user) fetchData()
  }, [user])

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Projects</h1>
      {error && <p className="text-red-500">{error}</p>}

      {projects.length === 0 ? (
        <div className="text-center text-gray-400 py-12">No projects assigned to you yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map(proj => (
            <div key={proj._id} className="bg-white rounded-xl shadow p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-gray-800">{proj.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${priorityColors[proj.priority]}`}>
                  {proj.priority}
                </span>
              </div>
              <p className="text-gray-500 text-sm">{proj.description || 'No description'}</p>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[proj.status]}`}>
                {proj.status}
              </span>
              {proj.deadline && (
                <p className="text-gray-400 text-xs">
                  📅 Deadline: {new Date(proj.deadline).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric'
                  })}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EmployeeProjects