import express from 'express';
import Scheme from '../models/Scheme';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Public: Get all schemes (filtered by siteCode if provided)
router.get('/', async (req, res) => {
  try {
    const { siteCode } = req.query;
    const filter = siteCode ? { siteCode } : {};
    const schemes = await Scheme.find(filter).sort({ createdAt: -1 });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Create scheme
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  const { name, description, status, images } = req.body;
  try {
    const scheme = new Scheme({
      name,
      description,
      status,
      images,
      siteCode: req.user!.siteCode
    });
    await scheme.save();
    res.status(201).json(scheme);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update scheme
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const { name, description, status, images } = req.body;
  try {
    const scheme = await Scheme.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { name, description, status, images },
      { new: true }
    );
    if (!scheme) return res.status(404).json({ message: 'Scheme not found' });
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete scheme
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const scheme = await Scheme.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!scheme) return res.status(404).json({ message: 'Scheme not found' });
    res.json({ message: 'Scheme deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;