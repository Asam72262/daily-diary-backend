import express from 'express';
import {
  getDiaryEntries,
  addDiaryEntry,
  updateDiaryEntry,
  deleteDiaryEntry,
} from '../controllers/diaryController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').all(protect).get(getDiaryEntries).post(addDiaryEntry);
router.route('/:id').all(protect).put(updateDiaryEntry).delete(deleteDiaryEntry);

export default router;