import mongoose from 'mongoose';

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, required: true },
  images: [{ type: String }],
  siteCode: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Scheme', schemeSchema);
