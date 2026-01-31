import express from 'express';
import {
    createPartner,
    getAllPartners,
    getPartnerById,
    updatePartner,
    deletePartner
} from '../controllers/partnerController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// Public routes
router.get('/', getAllPartners);
router.get('/:id', getPartnerById);

// Protected routes
router.post('/', authenticate, upload.single('logo'), createPartner);
router.put('/:id', authenticate, upload.single('logo'), updatePartner);
router.delete('/:id', authenticate, deletePartner);

export default router;
