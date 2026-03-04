import React from 'react'
import { useAuth } from '../context/authContext'
import { Navigate } from 'react-router-dom'

const PrivateRoutes = ({ children }) => {
    // We get user and loading from our context
    const { user, loading } = useAuth()

    // 1. While the app is still checking the token, show a loading message
    if (loading) {
        return <div>Loading...</div>
    }

    // 2. If loading is done and we have a user, show the dashboard (children)
    // 3. If no user, redirect to login
    return user ? children : <Navigate to="/login" />
}

export default PrivateRoutes