import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

interface IAdmin {
  username: string;
  password: string;
  siteCode: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const adminSchema = new mongoose.Schema<IAdmin>(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    siteCode: { type: String, required: true, default: 'panchayat' }
  },
  { timestamps: true }
);

// Compare password method
adminSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    console.error('Password comparison error:', error);
    return false;
  }
};

export default mongoose.model<IAdmin>('Admin', adminSchema);
