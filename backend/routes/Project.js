import express from 'express'
import Project from '../models/Project.js'
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET all projects
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const projects = await Project.find()
      .populate('assignedTo', 'name department')
      .sort({ createdAt: -1 })
    res.json({ success: true, projects })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// POST add project
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { name, description, assignedTo, deadline, status, priority } = req.body
    if (!name) return res.status(400).json({ success: false, error: 'Project name is required' })
    const project = new Project({ name, description, assignedTo, deadline, status, priority })
    await project.save()
    res.status(201).json({ success: true, project })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// PUT update project
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('assignedTo', 'name department')
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' })
    res.json({ success: true, project })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

// DELETE project
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Project deleted' })
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' })
  }
})

export default router