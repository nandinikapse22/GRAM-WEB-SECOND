import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  address: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  officeHours: { type: String, required: true },
  siteCode: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Contact', contactSchema);
