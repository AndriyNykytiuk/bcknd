import express from 'express';
import {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
} from '../controllers/projectController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// Public routes
router.get('/', getAllProjects);
router.get('/:id', getProjectById);

// Protected routes
router.post('/', authenticate, upload.array('photos', 10), createProject);
router.put('/:id', authenticate, upload.array('photos', 10), updateProject);
router.delete('/:id', authenticate, deleteProject);

export default router;
