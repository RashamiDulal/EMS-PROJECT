import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import AdminSummary from './pages/AdminSummary'
import Unauthorized from './pages/Unauthorized'
import PrivateRoutes from './utils/PrivateRoutes'
import RoleBaseRoutes from './utils/RoleBaseRoutes'
import EmployeeDashboard from './pages/EmployeeDashboard'
import AddEmployee from './pages/AddEmployee'
import ViewEmployee from './pages/ViewEmployee'
import EditEmployee from './pages/EditEmployee'
import EmployeeSalary from './pages/EmployeeSalary'
import Leaves from './pages/Leaves'
import Departments from './pages/Departments'
import Projects from './pages/Projects'
import EmployeeDashboardLayout from './pages/EmployeeDashboardLayout'
import EmployeeHome from './pages/employee/EmployeeHome'
import EmployeeProfile from './pages/employee/EmployeeProfile'
import EmployeeLeaves from './pages/employee/EmployeeLeaves'
import EmployeeSalaryView from './pages/employee/EmployeeSalaryView'
import EmployeeProjects from './pages/employee/EmployeeProjects'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin-dashboard" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Admin Routes */}
      <Route
        path="/admin-dashboard"
        element={
          <PrivateRoutes>
            <RoleBaseRoutes requiredRole={["admin"]}>
              <AdminDashboard />
            </RoleBaseRoutes>
          </PrivateRoutes>
        }
      >
        <Route index element={<AdminSummary />} />
        <Route path="employees" element={<EmployeeDashboard />} />
        <Route path="employees/add" element={<AddEmployee />} />
        <Route path="employees/view/:id" element={<ViewEmployee />} />
        <Route path="employees/edit/:id" element={<EditEmployee />} />
        <Route path="salary/:id" element={<EmployeeSalary />} />
        <Route path="leaves" element={<Leaves />} />
        <Route path="leaves/:employeeId" element={<Leaves />} />
        <Route path="departments" element={<Departments />} />
        <Route path="projects" element={<Projects />} />
      </Route>

      {/* Employee Routes */}
      <Route
        path="/employee-dashboard"
        element={
          <PrivateRoutes>
            <RoleBaseRoutes requiredRole={["employee"]}>
              <EmployeeDashboardLayout />
            </RoleBaseRoutes>
          </PrivateRoutes>
        }
      >
        <Route index element={<EmployeeHome />} />
        <Route path="profile" element={<EmployeeProfile />} />
        <Route path="leaves" element={<EmployeeLeaves />} />
        <Route path="salary" element={<EmployeeSalaryView />} />
        <Route path="projects" element={<EmployeeProjects />} />
      </Route>
    </Routes>
  )
}

export default App