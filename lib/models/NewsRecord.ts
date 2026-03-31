// lib/models/NewsRecord.ts
import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  date: String,
  category: String,
  data: mongoose.Schema.Types.Mixed 
});

// Avoid OverwriteModelError in Next.js development
export default mongoose.models.NewsRecord || mongoose.model('NewsRecord', newsSchema);