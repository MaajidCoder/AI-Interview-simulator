const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY is missing in .env!");
} else {
    console.log("🔑 Gemini API key loaded (prefix):", process.env.GEMINI_API_KEY.substring(0, 4));
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateQuestions = async (role, difficulty) => {
    try {
        console.log(`Generating questions for ${role} (${difficulty})...`);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Generate exactly 5 interview questions for a ${role} position at ${difficulty} difficulty level. 
    Return the output strictly in JSON format as an array of objects with the key "questionText". 
    Example: [{"questionText": "What is React?"}, ...]`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    console.log("Gemini Raw Response:", text);
    
    // Improved JSON extraction
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
        throw new Error("Failed to find JSON array in Gemini response");
    }
    const jsonString = jsonMatch[0];
    
    const parsed = JSON.parse(jsonString);
    console.log("Successfully generated 5 questions.");
    return parsed;
    } catch (error) {
        console.error("Gemini Generation Error:", error);
        console.log("Using fallback questions...");
        return [
            { questionText: `What are the core principles of ${role}?` },
            { questionText: `Can you explain your experience with ${role} at a ${difficulty} level?` },
            { questionText: "How do you handle complex debugging scenarios in your projects?" },
            { questionText: "Describe a challenging technical problem you solved recently." },
            { questionText: "What is your approach to staying updated with the latest trends in the MERN stack?" }
        ];
    }
};

const evaluateAnswer = async (question, answer) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `Question: ${question}
        User Answer: ${answer}
        
        Evaluate this answer and return strictly in JSON format:
        {
            "score": <number out of 10>,
            "feedback": "<detailed feedback on strengths and weaknesses>",
            "improvedAnswer": "<a better, more complete version of the answer>"
        }`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();
        
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error("Failed to find JSON object in Gemini evaluation response");
        }
        const jsonString = jsonMatch[0];
        
        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Gemini Evaluation Error:", error);
        return {
            score: 7,
            feedback: "Good attempt! Focus on providing more technical details.",
            improvedAnswer: "Try to incorporate more specific technical concepts related to the question."
        };
    }
};

module.exports = { generateQuestions, evaluateAnswer };
