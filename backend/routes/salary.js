import express from 'express'
import Salary from '../models/Salary.js'
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET /api/salary/:employeeId — get all salaries for an employee
router.get('/:employeeId', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const salaries = await Salary.find({ employeeId: req.params.employeeId })
      .sort({ payDate: -1 })
    res.json({ success: true, salaries })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// POST /api/salary — add salary record
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { employeeId, basicSalary, allowances, deductions, payDate } = req.body

    if (!employeeId || !basicSalary || !payDate) {
      return res.status(400).json({ success: false, error: 'EmployeeId, basicSalary and payDate are required' })
    }

    const salary = new Salary({ employeeId, basicSalary, allowances, deductions, payDate })
    await salary.save()
    res.status(201).json({ success: true, salary })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// DELETE /api/salary/:id — delete salary record
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    await Salary.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Salary record deleted' })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

export default router