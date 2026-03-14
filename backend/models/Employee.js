import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema({
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:       { type: String, required: true },
  department: { type: String, required: true },
  profileImage: { type: String, default: '' }
}, { timestamps: true })

export default mongoose.model('Employee', employeeSchema)