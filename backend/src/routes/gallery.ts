import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Gallery from '../models/Gallery';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/images/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Public: Get all gallery images (filtered by siteCode if provided)
router.get('/', async (req, res) => {
  try {
    const { siteCode } = req.query;
    const filter = siteCode ? { siteCode } : {};
    const images = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Upload image
router.post('/', authMiddleware, upload.single('image'), async (req: AuthRequest, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  try {
    const image = new Gallery({
      title: req.body.title || 'Gallery Image',
      image: '/uploads/images/' + req.file.filename,
      siteCode: req.user!.siteCode
    });
    await image.save();
    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update image
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const { title } = req.body;
  try {
    const image = await Gallery.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { title },
      { new: true }
    );
    if (!image) return res.status(404).json({ message: 'Image not found' });
    res.json(image);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete image
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const image = await Gallery.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!image) return res.status(404).json({ message: 'Image not found' });
    // Delete file from uploads
    const filePath = path.join(process.cwd(), (image as any).image);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    res.json({ message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
