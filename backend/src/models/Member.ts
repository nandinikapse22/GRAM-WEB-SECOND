import mongoose from 'mongoose';

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  contact: { type: String, required: true },
  image: { type: String },
  siteCode: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Member', memberSchema);
