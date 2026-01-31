import express from 'express';
import {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
    getUpcomingEvents,
    getPastEvents
} from '../controllers/eventController.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// Public routes
router.get('/', getAllEvents);
router.get('/upcoming', getUpcomingEvents);
router.get('/past', getPastEvents);
router.get('/:id', getEventById);

// Protected routes
router.post('/', authenticate, upload.array('photos', 10), createEvent);
router.put('/:id', authenticate, upload.array('photos', 10), updateEvent);
router.delete('/:id', authenticate, deleteEvent);

export default router;
