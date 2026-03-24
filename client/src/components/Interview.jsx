import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, Mic, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { getInterviewDetails, submitAnswer } from '../services/api';

const Interview = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [interview, setInterview] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInterview();
    }, [id]);

    const fetchInterview = async () => {
        try {
            const response = await getInterviewDetails(id);
            setInterview(response.data);
            
            // Find first unanswered question
            const firstUnanswered = response.data.questions.findIndex(q => !q.userAnswer);
            if (firstUnanswered !== -1) {
                setCurrentQuestionIndex(firstUnanswered);
            } else if (response.data.isCompleted) {
                navigate(`/results/${id}`);
            }
        } catch (error) {
            console.error("Failed to fetch interview:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        if (!answer.trim() || submitting) return;

        setSubmitting(true);
        try {
            const currentQuestion = interview.questions[currentQuestionIndex];
            const response = await submitAnswer({
                interviewId: id,
                questionId: currentQuestion._id,
                answer: answer.trim()
            });

            if (response.data.isCompleted) {
                navigate(`/results/${id}`);
            } else {
                setAnswer('');
                setCurrentQuestionIndex(prev => prev + 1);
                // Refresh interview data locally
                const updatedQuestions = [...interview.questions];
                updatedQuestions[currentQuestionIndex] = response.data.question;
                setInterview({ ...interview, questions: updatedQuestions });
            }
        } catch (error) {
            console.error("Failed to submit answer:", error);
            alert("Failed to submit answer. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}><Loader2 className="animate-spin" size={40} /></div>;
    if (!interview) return <div>Interview not found.</div>;

    const currentQuestion = interview.questions[currentQuestionIndex];

    return (
        <div className="fade-in" style={{ maxWidth: '800px', margin: '20px auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
                <div>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Question {currentQuestionIndex + 1} of {interview.questions.length}</h3>
                    <h2>{interview.role} Interview</h2>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {interview.questions.map((_, i) => (
                        <div 
                            key={i} 
                            style={{ 
                                width: '30px', 
                                height: '6px', 
                                borderRadius: '3px', 
                                background: i === currentQuestionIndex ? 'var(--primary)' : (interview.questions[i].userAnswer ? 'var(--secondary)' : 'var(--glass-border)')
                            }} 
                        />
                    ))}
                </div>
            </div>

            <div className="glass card" style={{ padding: '40px' }}>
                <div style={{ marginBottom: '30px' }}>
                    <h1 style={{ fontSize: '1.8rem', lineHeight: '1.4' }}>{currentQuestion.questionText}</h1>
                </div>

                <div className="input-group">
                    <label className="input-label">Your Answer</label>
                    <textarea 
                        className="input-field" 
                        rows="6" 
                        placeholder="Type your answer here... (be as detailed as possible)"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        style={{ resize: 'none' }}
                        disabled={submitting}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button className="btn btn-outline" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                        <Mic size={20} /> Voice Input (Coming Soon)
                    </button>
                    
                    <button 
                        onClick={handleSubmit} 
                        className="btn btn-primary" 
                        disabled={!answer.trim() || submitting}
                        style={{ minWidth: '160px', justifyContent: 'center' }}
                    >
                        {submitting ? <Loader2 className="animate-spin" size={20} /> : <>{currentQuestionIndex === interview.questions.length - 1 ? 'Finish Interview' : 'Next Question'} <ChevronRight size={20} /></>}
                    </button>
                </div>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
                <div className="glass" style={{ flex: 1, padding: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ padding: '8px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px', color: 'var(--primary)' }}>
                        <CheckCircle2 size={20} />
                    </div>
                    <p style={{ fontSize: '0.85rem' }}>Be professional and concise</p>
                </div>
                <div className="glass" style={{ flex: 1, padding: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ padding: '8px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '8px', color: 'var(--secondary)' }}>
                        <CheckCircle2 size={20} />
                    </div>
                    <p style={{ fontSize: '0.85rem' }}>Mention real-world examples</p>
                </div>
            </div>
        </div>
    );
};

export default Interview;
