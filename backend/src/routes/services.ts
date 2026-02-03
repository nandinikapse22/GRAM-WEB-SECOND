import express from 'express';
import Service from '../models/Service';
import authMiddleware, { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Admin: Get all services for the authenticated admin's siteCode
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const services = await Service.find({ siteCode: req.user!.siteCode });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Create service
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  const { name, description, eligibility, documents, fees, processingTime, formPdf } = req.body;
  try {
    const service = new Service({
      name,
      description,
      eligibility,
      documents,
      fees,
      processingTime,
      formPdf,
      siteCode: req.user!.siteCode
    });
    await service.save();
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update service
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const { name, description, eligibility, documents, fees, processingTime, formPdf } = req.body;
  try {
    const service = await Service.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.user!.siteCode },
      { name, description, eligibility, documents, fees, processingTime, formPdf },
      { new: true }
    );
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete service
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const service = await Service.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.user!.siteCode
    });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
