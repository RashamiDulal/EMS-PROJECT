import express from 'express'
import multer from 'multer'
import path from 'path'
import Employee from '../models/Employee.js'
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

// Multer setup for profile image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
})
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 2MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/
    const valid = allowed.test(path.extname(file.originalname).toLowerCase())
    valid ? cb(null, true) : cb(new Error('Images only (jpeg, jpg, png, webp)'))
  }
})


// GET /api/employees/user/:userId — get employee linked to a user account
router.get('/user/:userId', verifyToken, async (req, res) => {
  try {
    const employee = await Employee.findOne({ userId: req.params.userId })
    if (!employee) return res.status(404).json({ success: false, error: 'Employee not found' })
    res.json({ success: true, employee })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// GET /api/employees — get all employees
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 })
    res.json({ success: true, employees })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// GET /api/employees/:id — get single employee
router.get('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
    if (!employee) return res.status(404).json({ success: false, error: 'Employee not found' })
    res.json({ success: true, employee })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// POST /api/employees — add new employee
router.post('/', verifyToken, verifyAdmin, upload.single('profileImage'), async (req, res) => {
  try {
    const { name, department } = req.body

    if (!name || !department) {
      return res.status(400).json({ success: false, error: 'Name and department are required' })
    }

    const employee = new Employee({
      name,
      department,
      profileImage: req.file ? `uploads/${req.file.filename}` : ''
    })

    await employee.save()
    res.status(201).json({ success: true, employee })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// PUT /api/employees/:id — update employee
router.put('/:id', verifyToken, verifyAdmin, upload.single('profileImage'), async (req, res) => {
  try {
    const { name, department } = req.body

    const updateData = { name, department }
    if (req.file) updateData.profileImage = `uploads/${req.file.filename}`

    const employee = await Employee.findByIdAndUpdate(req.params.id, updateData, { new: true })
    if (!employee) return res.status(404).json({ success: false, error: 'Employee not found' })

    res.json({ success: true, employee })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// DELETE /api/employees/:id — delete employee
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id)
    if (!employee) return res.status(404).json({ success: false, error: 'Employee not found' })
    res.json({ success: true, message: 'Employee deleted' })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

export default router