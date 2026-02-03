import express from 'express';
import Contact from '../models/Contact';
import ContactMessage from '../models/ContactMessage';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Public: Get contact (filtered by siteCode if provided)
router.get('/', async (req, res) => {
  try {
    const { siteCode } = req.query;
    const filter = siteCode ? { siteCode } : {};
    const contact = await Contact.findOne(filter);
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Public: Submit contact message
router.post('/message', async (req, res) => {
  const { name, email, phone, subject, message, siteCode } = req.body;
  try {
    const contactMessage = new ContactMessage({
      name,
      email,
      phone,
      subject,
      message,
      siteCode: siteCode || 'panchayat'
    });
    await contactMessage.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Get all contact messages
router.get('/messages', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const messages = await ContactMessage.find({ siteCode: req.user!.siteCode }).sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Mark message as read
router.put('/messages/:id/read', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const message = await ContactMessage.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { isRead: true },
      { new: true }
    );
    if (!message) return res.status(404).json({ message: 'Message not found' });
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete message
router.delete('/messages/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const message = await ContactMessage.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!message) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update contact
router.put('/', authMiddleware, async (req: AuthRequest, res) => {
  const { address, phone, email, officeHours } = req.body;
  try {
    const contact = await Contact.findOneAndUpdate(
      { siteCode: req.user!.siteCode },
      { address, phone, email, officeHours },
      { new: true, upsert: true }
    );
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;