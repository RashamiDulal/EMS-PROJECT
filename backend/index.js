import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import connectDB from './db/db.js'
import authRoutes from './routes/auth.js'
import employeeRoutes from './routes/employee.js'
import salaryRoutes from './routes/salary.js'
import leaveRoutes from './routes/leave.js'
import departmentRoutes from './routes/department.js'
import projectRoutes from './routes/Project.js'
dotenv.config()
connectDB()

const app = express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/auth', authRoutes)
app.use('/api/employees', employeeRoutes)
app.use('/api/salary', salaryRoutes)
app.use('/api/leaves', leaveRoutes)
app.use('/api/departments', departmentRoutes)
app.use('/api/projects', projectRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))