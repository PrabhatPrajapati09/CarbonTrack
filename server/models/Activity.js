import mongoose from 'mongoose';

const activitySchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  // We store the calculated total kg of CO2
  totalCo2: {
    type: Number,
  },

  categoryBreakdown: {
    energy: Number,
    transport: Number,
    diet: Number,
    lifestyle: Number,
    waste: Number,
  },

  // 🔥 ADD THIS
  greenScore: Number,
  // We store the raw answers as an object for future breakdown/charts
  responses: {
    type: Object,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;