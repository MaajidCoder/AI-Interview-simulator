const express = require('express');
const router = express.Router();
const interviewController = require('../controllers/interview.controller');

router.post('/generate', (req, res, next) => {
    console.log("POST /api/interviews/generate reached");
    next();
}, interviewController.startInterview);
router.post('/submit', interviewController.submitAnswer);
router.get('/history', interviewController.getInterviewHistory);
router.get('/:id', interviewController.getInterviewDetails);

module.exports = router;
