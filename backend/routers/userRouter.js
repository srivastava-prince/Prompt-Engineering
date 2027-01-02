
const express = require('express');
const bcrypt = require('bcryptjs');
const Model = require('../models/userModel');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
require('dotenv').config();

const router = express.Router();

function isBcryptHash(value) {
    return /^\$2[aby]\$\d{2}\$/.test(String(value || ''));
}

function clampScore(value, max) {
    const num = Number(value);
    return Number.isFinite(num)
        ? Math.round(Math.min(max, Math.max(0, num)))
        : 0;
}

function computeStats(progress = []) {
    const completedCount = progress.filter(e => e.completed).length;
    const scores = progress.map(e => Number(e.assessmentScore) || 0);
    const totalPoints = scores.reduce((a, b) => a + b, 0);
    const validScores = scores.filter(s => s > 0);

    const averageScore = validScores.length
        ? Math.round(totalPoints / validScores.length)
        : 0;

    return { completedCount, totalPoints, averageScore };
}

function sortLeaderboardUsers(users) {
    return [...users].sort((a, b) =>
        (b.totalPoints || 0) - (a.totalPoints || 0) ||
        (b.completedCount || 0) - (a.completedCount || 0) ||
        (b.averageScore || 0) - (a.averageScore || 0) ||
        String(a.name || '').localeCompare(String(b.name || ''))
    );
}

async function getRank(userId) {
    const users = await Model.find().select(
        'name totalPoints completedCount averageScore'
    );

    const ranked = sortLeaderboardUsers(users);
    const index = ranked.findIndex(u => String(u._id) === String(userId));

    return { rank: index + 1, totalLearners: ranked.length };
}

function handleError(res, err, message = 'Server error') {
    console.error(err);
    return res.status(500).json({ message });
}

// ADD USER
router.post('/add', async (req, res) => {
    try {
        const { name, email, password, city } = req.body || {};

        if (!name || !email || !password)
            return res.status(400).json({
                message: 'Name, email, and password are required.'
            });

        const result = await new Model({
            name: String(name).trim(),
            email: String(email).trim().toLowerCase(),
            password: await bcrypt.hash(String(password), 10),
            ...(city ? { city } : {})
        }).save();

        const safeUser = result.toObject();
        delete safeUser.password;

        return res.status(200).json(safeUser);
    } catch (err) {
        return handleError(res, err);
    }
});

// GET ALL USERS
router.get('/getall', async (req, res) => {
    try {
        return res.status(200).json(await Model.find());
    } catch (err) {
        return handleError(res, err);
    }
});

// GET BY CITY
router.get('/getbycity/:city', async (req, res) => {
    try {
        return res.status(200).json(
            await Model.find({ city: req.params.city })
        );
    } catch (err) {
        return handleError(res, err);
    }
});

// GET BY EMAIL
router.get('/getbyemail/:email', async (req, res) => {
    try {
        return res.status(200).json(
            await Model.findOne({ email: req.params.email })
        );
    } catch (err) {
        return handleError(res, err);
    }
});

// UPDATE USER
router.put('/update/:id', async (req, res) => {
    try {
        return res.status(200).json(
            await Model.findByIdAndUpdate(req.params.id, req.body, { new: true })
        );
    } catch (err) {
        return handleError(res, err);
    }
});

// GET BY ID
router.get('/getbyid/:id', async (req, res) => {
    try {
        return res.status(200).json(
            await Model.findById(req.params.id)
        );
    } catch (err) {
        return handleError(res, err);
    }
});

// DELETE USER
router.delete('/delete/:id', async (req, res) => {
    try {
        return res.status(200).json(
            await Model.findByIdAndDelete(req.params.id)
        );
    } catch (err) {
        return handleError(res, err);
    }
});

const VALID_CHAPTERS = new Set(
    ['01', '02', '03', '04', '05', '06']
);

// GET AUTHENTICATED USER PROFILE
router.get('/me', auth, async (req, res) => {
    try {
        const user = await Model.findById(req.user._id).select('-password');

        if (!user)
            return res.status(404).json({ message: 'User not found' });

        const stats = computeStats(user.progress || []);
        const rankData = await getRank(user._id);

        return res.status(200).json({
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                city: user.city,
                progress: user.progress || [],
                ...stats,
                ...rankData
            }
        });
    } catch (err) {
        return handleError(res, err, 'Unable to fetch profile');
    }
});

// SAVE CHAPTER PROGRESS
router.post('/progress', auth, async (req, res) => {
    try {
        const {
            chapterId, completed, passed, practicalScore,
            mcqScore, assessmentScore, maxScore = 100
        } = req.body || {};

        const normalizedId = String(chapterId || '').padStart(2, '0');

        if (!VALID_CHAPTERS.has(normalizedId))
            return res.status(400).json({ message: 'Invalid chapter ID' });

        const user = await Model.findById(req.user._id).select('-password');

        if (!user)
            return res.status(404).json({ message: 'User not found' });

        if (!Array.isArray(user.progress)) user.progress = [];

        let entry = user.progress.find(e => e.chapterId === normalizedId);

        if (!entry) {
            user.progress.push({
                chapterId: normalizedId,
                completed: false,
                passed: false,
                assessmentScore: 0,
                practicalScore: 0,
                mcqScore: 0,
                maxScore: 100,
                updatedAt: new Date()
            });

            entry = user.progress[user.progress.length - 1];
        }

        if (practicalScore !== undefined)
            entry.practicalScore = Math.max(
                entry.practicalScore || 0,
                clampScore(practicalScore, 70)
            );

        if (mcqScore !== undefined)
            entry.mcqScore = Math.max(
                entry.mcqScore || 0,
                clampScore(mcqScore, 30)
            );

        if (assessmentScore !== undefined) {
            entry.assessmentScore = Math.max(
                entry.assessmentScore || 0,
                clampScore(assessmentScore, 100)
            );
        } else if (practicalScore !== undefined || mcqScore !== undefined) {
            entry.assessmentScore = Math.max(
                entry.assessmentScore || 0,
                clampScore(
                    (entry.practicalScore || 0) + (entry.mcqScore || 0),
                    100
                )
            );
        }

        if (maxScore !== undefined)
            entry.maxScore = Math.max(1, clampScore(maxScore, 100));

        if (passed === true) {
            entry.passed = true;
            entry.completed = true;
        }

        if (typeof completed === 'boolean')
            entry.completed = completed || entry.passed;

        entry.updatedAt = new Date();

        const stats = computeStats(user.progress);
        Object.assign(user, stats);

        user.markModified('progress');
        await user.save();

        const rankData = await getRank(user._id);

        return res.status(200).json({
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                city: user.city,
                progress: user.progress,
                ...stats,
                ...rankData
            }
        });
    } catch (err) {
        return handleError(res, err, 'Unable to save progress');
    }
});

// LEADERBOARD
router.get('/leaderboard', auth, async (req, res) => {
    try {
        const users = await Model.find().select(
            'name city progress totalPoints completedCount averageScore'
        );

        const ranked = sortLeaderboardUsers(users.map(u => ({
            _id: u._id,
            name: u.name || 'Learner',
            city: u.city || 'Unknown',
            ...computeStats(u.progress || []),
            isCurrentUser: String(u._id) === String(req.user._id)
        }))).map((u, i) => ({
            ...u,
            rank: i + 1
        }));

        return res.status(200).json({
            success: true,
            leaderboard: ranked
        });
    } catch (err) {
        return handleError(res, err, 'Unable to fetch leaderboard');
    }
});

// AUTHENTICATE USER
router.post('/authenticate', async (req, res) => {
    try {
        const email = String(req.body?.email || '').trim().toLowerCase();
        const password = String(req.body?.password || '');

        if (!email || !password)
            return res.status(400).json({
                message: 'Email and password are required.'
            });

        const result = await Model.findOne({
            email: {
                $regex: new RegExp(
                    `^${email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
                    'i'
                )
            }
        });

        if (!result)
            return res.status(403).json({ message: 'Invalid credentials' });

        let passwordMatches = isBcryptHash(result.password)
            ? await bcrypt.compare(password, result.password)
            : result.password === password;

        if (!passwordMatches)
            return res.status(403).json({ message: 'Invalid credentials' });

        // Upgrade legacy password
        if (!isBcryptHash(result.password)) {
            result.password = await bcrypt.hash(password, 10);
            await result.save();
        }

        const updatedUser = await Model.findByIdAndUpdate(
            result._id,
            {
                $inc: { loginCount: 1 },
                $set: { lastLoginAt: new Date() }
            },
            { new: true }
        );

        if (!updatedUser)
            return res.status(404).json({ message: 'User not found' });

        const token = jwt.sign(
            { _id: result._id, name: result.name },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return res.status(200).json({
            token,
            user: {
                _id: result._id,
                name: result.name,
                email: result.email,
                city: result.city,
                ...computeStats(result.progress || [])
            }
        });
    } catch (err) {
        return handleError(res, err);
    }
});

// DASHBOARD STATISTICS
router.get('/stats', auth, async (req, res) => {
    try {
        const totalUsers = await Model.countDocuments();

        const result = await Model.aggregate([
            { $group: { _id: null, total: { $sum: '$loginCount' } } }
        ]);

        return res.status(200).json({
            success: true,
            totalUsers,
            totalLogins: result[0]?.total || 0
        });
    } catch (err) {
        return handleError(res, err, 'Unable to fetch statistics');
    }
});


module.exports = router;
