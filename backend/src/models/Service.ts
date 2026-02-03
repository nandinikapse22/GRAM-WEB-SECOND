import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  eligibility: { type: String, required: true },
  documents: { type: String, required: true },
  fees: { type: String, required: true },
  processingTime: { type: String, required: true },
  formPdf: { type: String },
  siteCode: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Service', serviceSchema);
