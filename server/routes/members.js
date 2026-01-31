import express from 'express';
import {
    createMember,
    getAllMembers,
    getMemberById,
    updateMember,
    deleteMember
} from '../controllers/memberController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// Public routes
router.get('/', getAllMembers);
router.get('/:id', getMemberById);

// Protected routes
router.post('/', authenticate, upload.single('photo'), createMember);
router.put('/:id', authenticate, upload.single('photo'), updateMember);
router.delete('/:id', authenticate, deleteMember);

export default router;
