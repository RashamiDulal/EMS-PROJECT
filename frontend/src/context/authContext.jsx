import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'

const userContext = createContext()

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const token = localStorage.getItem('token')
                if (token) {
                    const response = await axios.get('http://localhost:5000/api/auth/verify', {
                        headers: { "Authorization": `Bearer ${token}` }
                    })
                    if (response.data.success) {
                        setUser(response.data.user)
                    }
                }
            } catch (error) {
                console.log("Verify error:", error)
                setUser(null)
            } finally {
                setLoading(false)
            }
        }
        verifyUser()
    }, [])

    const login = (user) => setUser(user)
    const logout = () => {
        setUser(null)
        localStorage.removeItem("token")
    }

    return (
        <userContext.Provider value={{ user, login, logout }}>
            {!loading ? children : <div>Loading App...</div>}
        </userContext.Provider>
    )
}

export const useAuth = () => useContext(userContext)
export default AuthProvider