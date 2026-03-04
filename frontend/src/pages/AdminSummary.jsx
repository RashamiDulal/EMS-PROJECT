import React from 'react'
import { MdPeople, MdBusiness, MdAttachMoney } from 'react-icons/md'
import { FaFileAlt, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa'

const SummaryCard = ({ icon, label, value }) => (
  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
    <div className="text-indigo-600 text-3xl mb-4">
      {icon}
    </div>
    <p className="text-gray-500 text-sm">{label}</p>
    <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
  </div>
)

const AdminSummary = () => {
  return (
    <div className="space-y-10">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Here’s what’s happening in your company today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard icon={<MdPeople />} label="Total Employees" value="5" />
        <SummaryCard icon={<MdBusiness />} label="Total Departments" value="3" />
        <SummaryCard icon={<MdAttachMoney />} label="Monthly Pay" value="$2500" />
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Leave Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SummaryCard icon={<FaFileAlt />} label="Leave Applied" value="2" />
          <SummaryCard icon={<FaCheckCircle />} label="Leave Approved" value="2" />
          <SummaryCard icon={<FaClock />} label="Leave Pending" value="1" />
          <SummaryCard icon={<FaTimesCircle />} label="Leave Rejected" value="2" />
        </div>
      </div>

    </div>
  )
}

export default AdminSummary