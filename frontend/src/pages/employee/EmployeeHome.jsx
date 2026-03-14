import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'
import { MdEventNote, MdAttachMoney, MdFolderOpen, MdPerson } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

const StatCard = ({ icon, label, value, color, onClick }) => (
  <div
    onClick={onClick}
    className={`bg-white rounded-xl shadow p-6 flex items-center gap-5 cursor-pointer hover:shadow-md transition-shadow border-l-4 ${color}`}
  >
    <div className="text-3xl text-gray-600">{icon}</div>
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
)

const EmployeeHome = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState({ leaves: 0, salary: 0, projects: 0 })
  const [employee, setEmployee] = useState(null)

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Get employee record linked to this user
        const empRes = await axios.get(`http://localhost:5000/api/employees/user/${user.id}`, { headers })
        const emp = empRes.data.employee
        setEmployee(emp)

        const [leaveRes, salaryRes, projRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/leaves/${emp._id}`, { headers }),
          axios.get(`http://localhost:5000/api/salary/${emp._id}`, { headers }),
          axios.get('http://localhost:5000/api/projects', { headers })
        ])

        const assignedProjects = projRes.data.projects.filter(p =>
          p.assignedTo?.some(e => e._id === emp._id)
        )

        setStats({
          leaves:   leaveRes.data.leaves.length,
          salary:   salaryRes.data.salaries.length,
          projects: assignedProjects.length
        })
      } catch (err) {
        console.error('Failed to load stats')
      }
    }
    if (user) fetchStats()
  }, [user])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Here's your personal overview</p>
      </div>

      {/* Profile Summary */}
      {employee && (
        <div className="bg-white rounded-xl shadow p-6 flex items-center gap-6">
          <img
            src={employee.profileImage
              ? `http://localhost:5000/${employee.profileImage}`
              : `https://ui-avatars.com/api/?name=${employee.name}&background=6366f1&color=fff&size=80`
            }
            alt={employee.name}
            className="w-16 h-16 rounded-full object-cover border-4 border-indigo-100"
          />
          <div>
            <h2 className="text-xl font-bold text-gray-800">{employee.name}</h2>
            <p className="text-gray-500 text-sm">{employee.department}</p>
            <p className="text-gray-400 text-xs mt-1">ID: {employee._id}</p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          icon={<MdEventNote />}
          label="My Leave Requests"
          value={stats.leaves}
          color="border-yellow-400"
          onClick={() => navigate('/employee-dashboard/leaves')}
        />
        <StatCard
          icon={<MdAttachMoney />}
          label="Salary Records"
          value={stats.salary}
          color="border-green-400"
          onClick={() => navigate('/employee-dashboard/salary')}
        />
        <StatCard
          icon={<MdFolderOpen />}
          label="Assigned Projects"
          value={stats.projects}
          color="border-indigo-400"
          onClick={() => navigate('/employee-dashboard/projects')}
        />
      </div>
    </div>
  )
}

export default EmployeeHome