const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['strength', 'cardio', 'flexibility', 'sports', 'other'],
    required: true
  },
  exercises: [{
    name: String,
    sets: [{
      reps: Number,
      weight: Number,
      duration: Number,
      distance: Number,
      restTime: Number
    }],
    notes: String
  }],
  duration: Number,
  caloriesBurned: Number,
  notes: String,
  pointsEarned: { type: Number, default: 0 }
}, {
  timestamps: true
});

workoutSchema.methods.calculatePoints = function() {
  let points = 10;
  points += Math.floor(this.duration / 10);
  points += this.exercises.length * 2;
  this.pointsEarned = points;
  return points;
};

module.exports = mongoose.model('Workout', workoutSchema);
