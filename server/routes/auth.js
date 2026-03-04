import express from 'express' // <--- Use express instead
import {login,verify} from '../controllers/authController.js'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/login', login) // This makes the final URL: /api/auth/login
router.post('/verify', authMiddleware,verify)
export default router;