import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import authRoutes from './routes/auth';
import noticeRoutes from './routes/notices';
import serviceRoutes from './routes/services';
import memberRoutes from './routes/members';
import schemeRoutes from './routes/schemes';
import meetingRoutes from './routes/meetings';
import contactRoutes from './routes/contact';
import galleryRoutes from './routes/gallery';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/panchayat_system';

// Single database connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected to: panchayat_system'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/gallery', galleryRoutes);

app.get('/', (req: any, res: any) => {
  res.send('Gram Panchayat Backend');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});