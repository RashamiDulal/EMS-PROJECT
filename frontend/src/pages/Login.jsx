import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const [signInData, setSignInData] = useState({ email: '', password: '' })
  const [signUpData, setSignUpData] = useState({
    firstName: '', lastName: '', email: '', password: '', confirmPassword: '', role: 'employee'
  })

  const handleSignIn = async (e) => {
    e.preventDefault()
    setError('')
    try {
      setLoading(true)
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: signInData.email.trim(),
        password: signInData.password.trim()
      })
      if (res.data.success) {
        login(res.data.user)
        localStorage.setItem('token', res.data.token)
        navigate(res.data.user.role === 'admin' ? '/admin-dashboard' : '/employee-dashboard')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setError('')

    if (!signUpData.firstName.trim()) return setError('First name is required')
    if (!signUpData.lastName.trim()) return setError('Last name is required')
    if (!signUpData.email.trim()) return setError('Email is required')
    if (signUpData.password.length < 6) return setError('Password must be at least 6 characters')
    if (signUpData.password !== signUpData.confirmPassword) return setError('Passwords do not match')

    try {
      setLoading(true)
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: `${signUpData.firstName} ${signUpData.lastName}`,
        email: signUpData.email.trim(),
        password: signUpData.password,
        role: signUpData.role
      })
      if (res.data.success) {
        login(res.data.user)
        localStorage.setItem('token', res.data.token)
        navigate(res.data.user.role === 'admin' ? '/admin-dashboard' : '/employee-dashboard')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen">

      {/* Left — Illustration */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-400 to-blue-600 items-center justify-center p-12">
        <div className="text-center text-white space-y-6">
          {/* SVG Illustration */}
          <svg viewBox="0 0 400 300" className="w-full max-w-md" fill="none">
            {/* Background blobs */}
            <ellipse cx="200" cy="260" rx="180" ry="30" fill="rgba(255,255,255,0.1)" />
            {/* Desk */}
            <rect x="80" y="200" width="240" height="12" rx="6" fill="rgba(255,255,255,0.3)" />
            <rect x="90" y="212" width="10" height="50" rx="3" fill="rgba(255,255,255,0.2)" />
            <rect x="300" y="212" width="10" height="50" rx="3" fill="rgba(255,255,255,0.2)" />
            {/* Monitor */}
            <rect x="150" y="130" width="100" height="70" rx="8" fill="rgba(255,255,255,0.25)" />
            <rect x="158" y="138" width="84" height="54" rx="4" fill="rgba(255,255,255,0.15)" />
            <rect x="190" y="200" width="20" height="10" rx="2" fill="rgba(255,255,255,0.2)" />
            <rect x="175" y="208" width="50" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
            {/* Chair */}
            <rect x="185" y="170" width="30" height="35" rx="4" fill="rgba(255,255,255,0.2)" />
            <rect x="180" y="205" width="40" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
            {/* Clock */}
            <circle cx="110" cy="120" r="28" fill="rgba(255,255,255,0.25)" />
            <circle cx="110" cy="120" r="22" fill="rgba(255,255,255,0.15)" />
            <line x1="110" y1="120" x2="110" y2="102" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="110" y1="120" x2="122" y2="120" stroke="white" strokeWidth="2" strokeLinecap="round" />
            {/* Calendar */}
            <rect x="270" y="100" width="60" height="65" rx="6" fill="rgba(255,255,255,0.25)" />
            <rect x="270" y="100" width="60" height="20" rx="6" fill="rgba(255,255,255,0.3)" />
            <line x1="285" y1="135" x2="315" y2="135" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <line x1="285" y1="148" x2="315" y2="148" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <line x1="300" y1="120" x2="316" y2="136" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            <line x1="316" y1="120" x2="300" y2="136" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
          </svg>

          <div>
            <h2 className="text-3xl font-bold">Employee Management</h2>
            <p className="text-blue-100 mt-2 text-sm">
              Manage your team efficiently with our powerful EMS platform
            </p>
          </div>
        </div>
      </div>

      {/* Right — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-6">

          {/* Title */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800">
              {isSignIn ? 'Welcome Back!' : 'Create Account'}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {isSignIn ? 'Sign in to your EMS account' : 'Register a new EMS account'}
            </p>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm bg-red-50 border border-red-200 px-3 py-2 rounded-lg text-center">
              {error}
            </p>
          )}

          {/* Sign In Form */}
          {isSignIn ? (
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                value={signInData.email}
                onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
              <input
                type="password"
                placeholder="Password"
                value={signInData.password}
                onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
              <button
                onClick={handleSignIn}
                disabled={loading}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </div>
          ) : (
            /* Sign Up Form */
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  value={signUpData.firstName}
                  onChange={(e) => setSignUpData({ ...signUpData, firstName: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={signUpData.lastName}
                  onChange={(e) => setSignUpData({ ...signUpData, lastName: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                value={signUpData.email}
                onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
              <input
                type="password"
                placeholder="Password"
                value={signUpData.password}
                onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={signUpData.confirmPassword}
                onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />

              {/* Role Selection */}
              <div className="flex gap-4">
                {['admin', 'employee'].map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSignUpData({ ...signUpData, role })}
                    className={`flex-1 py-2 rounded-lg border-2 text-sm font-medium capitalize transition-colors ${
                      signUpData.role === role
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {role === 'admin' ? '👑 Admin' : '👤 Employee'}
                  </button>
                ))}
              </div>

              <button
                onClick={handleSignUp}
                disabled={loading}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Creating account...' : 'Sign Up'}
              </button>
            </div>
          )}

          {/* Toggle */}
          <p className="text-center text-gray-500 text-sm">
            {isSignIn ? "Don't have an account?" : 'Already have an account?'}
            {' '}
            <button
              onClick={() => { setIsSignIn(!isSignIn); setError('') }}
              className="text-blue-600 font-semibold hover:underline"
            >
              {isSignIn ? 'Sign Up' : 'Sign In'}
            </button>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login