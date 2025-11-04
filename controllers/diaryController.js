import Diary from '../models/diaryModel.js';

export const getDiaryEntries = async (req, res) => {
  const entries = await Diary.find({ user: req.user.id }).sort({ date: -1 });
  res.status(200).json(entries);
};

export const addDiaryEntry = async (req, res) => {
  const { date, title, description, mood } = req.body;
  if (!date || !title || !description || !mood) {
    return res.status(400).json({ message: 'Please add all fields' });
  }
  const entry = await Diary.create({
    user: req.user.id,
    date,
    title,
    description,
    mood,
  });
  res.status(201).json(entry);
};

export const updateDiaryEntry = async (req, res) => {
  const entry = await Diary.findById(req.params.id);
  if (!entry) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  if (entry.user.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized' });
  }
  const updatedEntry = await Diary.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updatedEntry);
};

export const deleteDiaryEntry = async (req, res) => {
  const entry = await Diary.findById(req.params.id);
  if (!entry) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  if (entry.user.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized' });
  }
  await entry.deleteOne();
  res.status(200).json({ id: req.params.id, message: 'Entry removed' });
};