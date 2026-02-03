import express from 'express';
import Meeting from '../models/Meeting';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Admin: Get all meetings for the authenticated admin's siteCode
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const meetings = await Meeting.find({ siteCode: req.user!.siteCode });
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Create meeting
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  const { title, date, resolutionsPdf } = req.body;
  try {
    const meeting = new Meeting({
      title,
      date,
      resolutionsPdf,
      siteCode: req.user!.siteCode
    });
    await meeting.save();
    res.status(201).json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update meeting
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const { title, date, resolutionsPdf } = req.body;
  try {
    const meeting = await Meeting.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { title, date, resolutionsPdf },
      { new: true }
    );
    if (!meeting) return res.status(404).json({ message: 'Meeting not found' });
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete meeting
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const meeting = await Meeting.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!meeting) return res.status(404).json({ message: 'Meeting not found' });
    res.json({ message: 'Meeting deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
