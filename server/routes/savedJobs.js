import express from 'express';
import { getSavedJobs, saveJob, removeSavedJob } from '../controllers/savedJobsController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);

router.get('/', getSavedJobs);
router.post('/', saveJob);
router.delete('/:jobId', removeSavedJob);

export default router;

