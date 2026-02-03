import mongoose from 'mongoose';

const meetingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  resolutionsPdf: { type: String },
  siteCode: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Meeting', meetingSchema);
