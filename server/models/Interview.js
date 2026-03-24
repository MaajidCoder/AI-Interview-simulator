const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    questionText: { type: String, required: true },
    userAnswer: { type: String, default: '' },
    score: { type: Number, default: 0 },
    feedback: { type: String, default: '' },
    improvedAnswer: { type: String, default: '' }
});

const InterviewSchema = new mongoose.Schema({
    role: { type: String, required: true },
    difficulty: { type: String, required: true },
    questions: [QuestionSchema],
    overallScore: { type: Number, default: 0 },
    isCompleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Interview', InterviewSchema);
