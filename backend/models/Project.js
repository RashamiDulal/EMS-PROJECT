import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, default: '' },
  assignedTo:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Employee' }],
  deadline:    { type: Date },
  status:      { type: String, enum: ['Active', 'Completed', 'On Hold'], default: 'Active' },
  priority:    { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' }
}, { timestamps: true })

export default mongoose.model('Project', projectSchema)