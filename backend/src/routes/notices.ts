import express from 'express';
import Notice from '../models/Notice';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Public: Get all notices (filtered by siteCode if provided)
router.get('/', async (req, res) => {
  try {
    const { siteCode } = req.query;
    const filter = siteCode ? { siteCode } : {};
    const notices = await Notice.find(filter).sort({ date: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Create notice
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  const { title, description, pdf } = req.body;
  try {
    const notice = new Notice({
      title,
      description,
      pdf,
      date: new Date(),
      siteCode: req.user!.siteCode
    });
    await notice.save();
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update notice
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const { title, description, pdf } = req.body;
  try {
    const notice = await Notice.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { title, description, pdf },
      { new: true }
    );
    if (!notice) return res.status(404).json({ message: 'Notice not found' });
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete notice
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const notice = await Notice.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!notice) return res.status(404).json({ message: 'Notice not found' });
    res.json({ message: 'Notice deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;