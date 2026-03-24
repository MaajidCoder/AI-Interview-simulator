const Interview = require('../models/Interview');
const { generateQuestions, evaluateAnswer } = require('../services/gemini');

exports.startInterview = async (req, res) => {
    try {
        if (!req.body || !req.body.role) {
            return res.status(400).json({ error: "Missing required fields: role" });
        }
        const { role, difficulty = 'Medium' } = req.body;
        const questionsData = await generateQuestions(role, difficulty);
        console.log("Generated Questions:", questionsData);

        const interview = new Interview({
            role,
            difficulty,
            questions: questionsData.map(q => ({ questionText: q.questionText }))
        });

        console.log("Saving interview to DB...");
        await interview.save();
        console.log("✅ Interview saved! ID:", interview._id);
        res.status(201).json(interview);
    } catch (error) {
        console.error("❌ Start Interview ERROR:", error);
        res.status(500).json({ 
            error: "Failed to generate interview", 
            message: error.message,
            stack: error.stack
        });
    }
};

exports.submitAnswer = async (req, res) => {
    try {
        const { interviewId, questionId, answer } = req.body;
        const interview = await Interview.findById(interviewId);
        
        if (!interview) return res.status(404).json({ error: "Interview not found" });

        const question = interview.questions.id(questionId);
        if (!question) return res.status(404).json({ error: "Question not found" });

        const evaluation = await evaluateAnswer(question.questionText, answer);

        question.userAnswer = answer;
        question.score = evaluation.score;
        question.feedback = evaluation.feedback;
        question.improvedAnswer = evaluation.improvedAnswer;

        // Check if all questions are answered
        const allAnswered = interview.questions.every(q => q.userAnswer !== "");
        if (allAnswered) {
            interview.isCompleted = true;
            const totalScore = interview.questions.reduce((sum, q) => sum + q.score, 0);
            interview.overallScore = totalScore / interview.questions.length;
        }

        await interview.save();
        res.json({ question, isCompleted: interview.isCompleted });
    } catch (error) {
        console.error("Submit Answer Error:", error);
        res.status(500).json({ error: "Failed to evaluate answer" });
    }
};

exports.getInterviewHistory = async (req, res) => {
    try {
        const history = await Interview.find().sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch history" });
    }
};

exports.getInterviewDetails = async (req, res) => {
    try {
        const interview = await Interview.findById(req.params.id);
        if (!interview) return res.status(404).json({ error: "Interview not found" });
        res.json(interview);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch interview details" });
    }
};
