import React from 'react'
import { useAuth } from '../context/authContext'
import { Navigate } from 'react-router-dom'

const RoleBaseRoutes = ({ children, requiredRole }) => {
    const { user, loading } = useAuth()

    // 1. Still verifying auth state
    if (loading) {
        return <div>Loading...</div>
    }

    // 2. Not logged in → send to login
    if (!user) {
        return <Navigate to="/login" />
    }

    // 3. Wrong role → send to unauthorized
    if (!requiredRole.includes(user.role)) {
        return <Navigate to="/unauthorized" />
    }

    // 4. All good → render the page
    return children
}

export default RoleBaseRoutes