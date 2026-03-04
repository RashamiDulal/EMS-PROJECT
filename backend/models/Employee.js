import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  department: { type: String, required: true },
  profileImage: { type: String, default: '' }
}, { timestamps: true })

export default mongoose.model('Employee', employeeSchema)