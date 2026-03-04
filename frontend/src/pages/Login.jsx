import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import{useAuth}from "../context/authContext";

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null)
    const {login}=useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {

        e.preventDefault();
        try {
            // Trim values to remove accidental spaces before sending to backend
            const emailValue = email.trim();
            const passwordValue = password.trim();

            const response = await axios.post("http://127.0.0.1:5000/api/auth/login", { 
                email: emailValue, 
                password: passwordValue 
            });
            
            if (response.data.success) {
                login(response.data.user)
                localStorage.setItem("token", response.data.token);
                
                // Redirect based on the role received from the server
                const role = response.data.user.role;
                if (role === "admin") {
                    navigate('/admin-dashboard');
                } else {
                    navigate('/employee-dashboard');
                }
            }
        } catch (error) {
            // Handle specific backend errors (like 401 Unauthorized)
            if (error.response && !error.response.data.success) {
                setError(error.response.data.error);
            } else {
                setError("Server Error. Please try again later.");
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-500 to-gray-200">
            <h1 className="font-serif text-3xl text-white mb-6">Employee Management System</h1>
            <div className="border shadow-lg p-8 w-96 bg-white rounded-xl">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
                
                {error && (
                    <p className="text-red-500 text-sm mb-4 text-center bg-red-50 py-1 rounded border border-red-200">
                        {error}
                    </p>
                )}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2">Email</label>
                        <input 
                            type="email" 
                            placeholder="Enter Email" 
                            className="w-full px-3 py-2 border rounded focus:outline-blue-600 text-black" 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 font-semibold mb-2">Password</label>
                        <input 
                            type="password" 
                            placeholder="********" 
                            className="w-full px-3 py-2 border rounded focus:outline-blue-600 text-black" 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition-colors"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;