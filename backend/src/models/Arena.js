const mongoose = require('mongoose');

const arenaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  type: {
    type: String,
    enum: ['weight_loss', 'strength_gain', 'endurance', 'consistency', 'specific_exercise'],
    required: true
  },
  
  criteria: {
    experienceLevel: [{
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert']
    }],
    ageRange: {
      min: { type: Number, default: 13 },
      max: { type: Number, default: 100 }
    },
    fitnessScoreRange: {
      min: Number,
      max: Number
    },
    maxParticipants: { type: Number, default: 10, max: 50 }
  },
  
  challenge: {
    goal: {
      type: String,
      required: true
    },
    metric: {
      type: String,
      enum: ['workouts_completed', 'weight_lifted', 'distance_run', 'weight_change', 'time_improvement'],
      required: true
    },
    target: mongoose.Mixed,
    unit: String
  },
  
  duration: {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true }
  },
  
  participants: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    joinedAt: { type: Date, default: Date.now },
    currentProgress: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    rank: Number
  }],
  
  leaderboard: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    score: Number,
    progress: Number,
    lastUpdated: Date
  }],
  
  rewards: {
    winner: {
      points: { type: Number, default: 100 },
      badge: String,
      title: String
    },
    participation: {
      points: { type: Number, default: 25 }
    }
  },
  
  status: {
    type: String,
    enum: ['upcoming', 'active', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Check if user can join arena
arenaSchema.methods.canUserJoin = function(user) {
  const alreadyJoined = this.participants.some(p => 
    p.userId.toString() === user._id.toString() && p.isActive
  );
  if (alreadyJoined) return { canJoin: false, reason: 'Already joined' };
  
  const activeParticipants = this.participants.filter(p => p.isActive).length;
  if (activeParticipants >= this.criteria.maxParticipants) {
    return { canJoin: false, reason: 'Arena is full' };
  }
  
  return { canJoin: true };
};

module.exports = mongoose.model('Arena', arenaSchema);
