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

function App() {
  return (
    <Routes>
      {/* Redirect root to dashboard */}
      <Route path="/" element={<Navigate to="/admin-dashboard" />} />

      {/* Public Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Admin Layout */}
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
        {/* Default landing page */}
        <Route index element={<AdminSummary />} />

        {/* Employee routes — nested so they get sidebar + navbar */}
        <Route path="employees" element={<EmployeeDashboard />} />
        <Route path="employees/add" element={<AddEmployee />} />
        <Route path="employees/view/:id" element={<ViewEmployee />} />
        <Route path="employees/edit/:id" element={<EditEmployee />} />

        {/* Future routes */}
        {/* <Route path="departments" element={<DepartmentList />} /> */}
        {/* <Route path="leaves" element={<LeaveList />} /> */}
      </Route>
    </Routes>
  )
}

export default App