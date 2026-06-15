import express from 'express';
import { saveSurvey, getActivities, getActivityHistory } from '../controllers/activityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/save', protect, saveSurvey);
router.get('/get', protect, getActivities);
router.get('/history', protect, getActivityHistory);

export default router;
