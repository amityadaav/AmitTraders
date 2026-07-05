import mongoose from 'mongoose'

const bulkInquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    company: { type: String },
    email: { type: String, required: true },
    phone: { type: String },
    shoeType: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    message: { type: String },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true },
)

const BulkInquiry = mongoose.model('BulkInquiry', bulkInquirySchema)

export default BulkInquiry
