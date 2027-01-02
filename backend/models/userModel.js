
const { Schema, model, models } = require('mongoose');

const chapterProgressSchema = new Schema(
    {
        chapterId: {
            type: String,
            required: true
        },
        completed: {
            type: Boolean,
            default: false
        },
        passed: {
            type: Boolean,
            default: false
        },
        assessmentScore: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },
        practicalScore: {
            type: Number,
            default: 0,
            min: 0,
            max: 70
        },
        mcqScore: {
            type: Number,
            default: 0,
            min: 0,
            max: 30
        },
        maxScore: {
            type: Number,
            default: 100,
            min: 1
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    { _id: false }
);

const mySchema = new Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            unique: true
        },
        password: {
            type: String,
            required: true
        },
        city: {
            type: String,
            default: 'Unknown'
        },
        progress: {
            type: [chapterProgressSchema],
            default: []
        },
        completedCount: {
            type: Number,
            default: 0
        },
        totalPoints: {
            type: Number,
            default: 0
        },
        averageScore: {
            type: Number,
            default: 0
        },

        // Login tracking
        loginCount: {
            type: Number,
            default: 0
        },
        lastLoginAt: {
            type: Date,
            default: null
        }
    },
    { timestamps: true }
);

module.exports = models.users || model('users', mySchema);
