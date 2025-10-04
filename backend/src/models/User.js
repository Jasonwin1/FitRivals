const mongoose = require ('mongoose');
const bcrypt = require ('bcryptjs');
const userSchema = new mongoose.Schema({
 username: {
   type: String,
required: true,
 unique: true,
trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  profile: {
    age: {
      type: Number,
      required: true,
      min: 13,
      max: 100
    },
    weight: Number,
    height: Number,
    experienceLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'beginner'
    },
    avatar: String,
    bio: String
  },
  fitnessStats: {
    benchPress: { type: Number, default: 0 },
    squat: { type: Number, default: 0 },
    deadlift: { type: Number, default: 0 },
    overheadPress: { type: Number, default: 0 },
    best5kTime: Number,
    best10kTime: Number,
    bestMileTime: Number,
    totalWorkouts: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    totalPoints: { type: Number, default: 0 },
    level: { type: Number, default: 1 }
  },
  goals: {
    primary: {
      type: {
        type: String,
        enum: ['weight_loss', 'muscle_gain', 'strength', 'endurance', 'general_fitness']
      },
      target: mongoose.Mixed,
      deadline: Date,
      description: String
    }
  },
  achievements: [{
    id: String,
    title: String,
    description: String,
    earnedAt: { type: Date, default: Date.now },
    points: Number
  }],
  settings: {
    isPublic: { type: Boolean, default: true },
    allowChallenges: { type: Boolean, default: true }
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
