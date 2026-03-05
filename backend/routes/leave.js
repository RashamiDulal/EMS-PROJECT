import express from 'express'
import Leave from '../models/Leaves.js'
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET /api/leaves — get all leaves (admin)
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate('employeeId', 'name department')
      .sort({ createdAt: -1 })
    res.json({ success: true, leaves })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// GET /api/leaves/:employeeId — get leaves for specific employee
router.get('/:employeeId', verifyToken, async (req, res) => {
  try {
    const leaves = await Leave.find({ employeeId: req.params.employeeId })
      .sort({ createdAt: -1 })
    res.json({ success: true, leaves })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// POST /api/leaves — apply for leave
router.post('/', verifyToken, async (req, res) => {
  try {
    const { employeeId, leaveType, startDate, endDate, reason } = req.body

    if (!employeeId || !leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ success: false, error: 'All fields are required' })
    }

    const leave = new Leave({ employeeId, leaveType, startDate, endDate, reason })
    await leave.save()
    res.status(201).json({ success: true, leave })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// PUT /api/leaves/:id — approve or reject leave (admin only)
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status' })
    }

    const leave = await Leave.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    )
    if (!leave) return res.status(404).json({ success: false, error: 'Leave not found' })

    res.json({ success: true, leave })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// DELETE /api/leaves/:id
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await Leave.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Leave deleted' })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

export default router