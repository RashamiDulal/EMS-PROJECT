import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import axios from 'axios'

const EmployeeSalaryView = () => {
  const { user } = useAuth()
  const [salaries, setSalaries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empRes = await axios.get(`http://localhost:5000/api/employees/user/${user.id}`, { headers })
        const emp = empRes.data.employee
        const salRes = await axios.get(`http://localhost:5000/api/salary/${emp._id}`, { headers })
        setSalaries(salRes.data.salaries)
      } catch {
        setError('Failed to load salary records')
      } finally {
        setLoading(false)
      }
    }
    if (user) fetchData()
  }, [user])

  if (loading) return <div className="text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Salary Records</h1>
      {error && <p className="text-red-500">{error}</p>}

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left min-w-[700px]">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">SN</th>
              <th className="px-6 py-4">Basic Salary</th>
              <th className="px-6 py-4">Allowances</th>
              <th className="px-6 py-4">Deductions</th>
              <th className="px-6 py-4">Net Salary</th>
              <th className="px-6 py-4">Pay Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {salaries.length === 0 ? (
              <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-400">No salary records found</td></tr>
            ) : (
              salaries.map((sal, index) => (
                <tr key={sal._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4">${sal.basicSalary.toLocaleString()}</td>
                  <td className="px-6 py-4 text-green-600">+${sal.allowances.toLocaleString()}</td>
                  <td className="px-6 py-4 text-red-500">-${sal.deductions.toLocaleString()}</td>
                  <td className="px-6 py-4 font-bold text-indigo-600">${sal.netSalary.toLocaleString()}</td>
                  <td className="px-6 py-4">{new Date(sal.payDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EmployeeSalaryView