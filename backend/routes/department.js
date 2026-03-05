import express from 'express'
import Department from '../models/Department.js'
import Employee from '../models/Employee.js'
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET /api/departments
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 })

    const departmentsWithCount = await Promise.all(
      departments.map(async (dept) => {
        const count = await Employee.countDocuments({
          department: { $regex: new RegExp(`^${dept.name}$`, 'i') }
        })
        return { ...dept._doc, employeeCount: count }
      })
    )

    res.json({ success: true, departments: departmentsWithCount })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// POST /api/departments
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { name, description } = req.body
    if (!name) return res.status(400).json({ success: false, error: 'Department name is required' })

    const existing = await Department.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } })
    if (existing) return res.status(400).json({ success: false, error: 'Department already exists' })

    const department = new Department({ name, description })
    await department.save()
    res.status(201).json({ success: true, department })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// PUT /api/departments/:id
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { name, description } = req.body
    const department = await Department.findByIdAndUpdate(
      req.params.id, { name, description }, { new: true }
    )
    if (!department) return res.status(404).json({ success: false, error: 'Department not found' })

    // Also recount employees
    const count = await Employee.countDocuments({
      department: { $regex: new RegExp(`^${department.name}$`, 'i') }
    })

    res.json({ success: true, department: { ...department._doc, employeeCount: count } })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// DELETE /api/departments/:id
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id)
    if (!department) return res.status(404).json({ success: false, error: 'Department not found' })
    res.json({ success: true, message: 'Department deleted' })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

export default router