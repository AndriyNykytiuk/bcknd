import express from 'express';
import {
    uploadPhoto,
    getAllPhotos,
    getPhotoById,
    updatePhoto,
    deletePhoto
} from '../controllers/photoController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// Public routes
router.get('/', getAllPhotos);
router.get('/:id', getPhotoById);

// Protected routes
router.post('/', authenticate, upload.single('photo'), uploadPhoto);
router.put('/:id', authenticate, updatePhoto);
router.delete('/:id', authenticate, deletePhoto);

export default router;
