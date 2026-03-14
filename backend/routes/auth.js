import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import User from '../models/User.js'
import { verifyToken } from '../middleware/authMiddleware.js'

const router = express.Router()

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ success: false, error: 'Invalid credentials' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(401).json({ success: false, error: 'Invalid credentials' })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, role: user.role }
    })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'All fields are required' })
    }

    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(400).json({ success: false, error: 'Email already registered' })
    }

    const user = new User({ name, email, password, role: role || 'employee' })
    await user.save()

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, role: user.role }
    })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// GET /api/auth/verify
router.get('/verify', verifyToken, (req, res) => {
  res.json({ success: true, user: req.user })
})

export default router