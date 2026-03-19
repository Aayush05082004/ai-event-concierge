import express from 'express';
import { generateEventPlan, getHistory } from '../controllers/eventController';

const router = express.Router();

router.post('/generate', generateEventPlan);
router.get('/history', getHistory);

export default router;
