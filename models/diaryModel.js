import mongoose from 'mongoose';

const diarySchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    date: { type: Date, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    mood: { type: String, required: true },
  },
  { timestamps: true }
);

const Diary = mongoose.model('Diary', diarySchema);
export default Diary;