import mongoose from 'mongoose';

const EventSearchSchema = new mongoose.Schema({
  prompt: { type: String, required: true },
  response: {
    venueName: { type: String, required: true },
    location: { type: String, required: true },
    estimatedCost: { type: String, required: true },
    whyItFits: { type: String, required: true }
  },
  createdAt: { type: Date, default: Date.now }
});

export const EventSearch = mongoose.model('EventSearch', EventSearchSchema);
