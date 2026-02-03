import express from 'express';
import Member from '../models/Member';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Public: Get all members (filtered by siteCode if provided)
router.get('/', async (req, res) => {
  try {
    const { siteCode } = req.query;
    const filter = siteCode ? { siteCode } : {};
    const members = await Member.find(filter).sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Create member
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  const { name, position, contact, image } = req.body;
  try {
    const member = new Member({
      name,
      position,
      contact,
      image,
      siteCode: req.user!.siteCode
    });
    await member.save();
    res.status(201).json(member);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update member
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const { name, position, contact, image } = req.body;
  try {
    const member = await Member.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { name, position, contact, image },
      { new: true }
    );
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete member
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const member = await Member.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.json({ message: 'Member deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
