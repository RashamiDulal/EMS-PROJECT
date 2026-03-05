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

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin-dashboard" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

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
        <Route path="departments" element={<Departments />} />
        <Route path="leaves" element={<Leaves />} />
        <Route path="leaves/:employeeId" element={<Leaves />} />
      </Route>
    </Routes>
  )
}

export default App