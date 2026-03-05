import mongoose from 'mongoose'

const salarySchema = new mongoose.Schema({
  employeeId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  basicSalary: { type: Number, required: true },
  allowances:  { type: Number, default: 0 },
  deductions:  { type: Number, default: 0 },
  netSalary:   { type: Number },
  payDate:     { type: Date, required: true }
}, { timestamps: true })

// Auto calculate net salary before saving
salarySchema.pre('save', function (next) {
  this.netSalary = this.basicSalary + this.allowances - this.deductions
  next()
})

export default mongoose.model('Salary', salarySchema)