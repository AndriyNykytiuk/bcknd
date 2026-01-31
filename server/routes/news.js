import express from 'express';
import {
    createNews,
    getAllNews,
    getNewsById,
    updateNews,
    deleteNews
} from '../controllers/newsController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// Public routes
router.get('/', getAllNews);
router.get('/:id', getNewsById);

// Protected routes
router.post('/', authenticate, upload.fields([
    { name: 'photos', maxCount: 10 },
    { name: 'videos', maxCount: 5 }
]), createNews);

router.put('/:id', authenticate, upload.fields([
    { name: 'photos', maxCount: 10 },
    { name: 'videos', maxCount: 5 }
]), updateNews);

router.delete('/:id', authenticate, deleteNews);

export default router;
