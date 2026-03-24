import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, AlertCircle, CheckCircle, ArrowRight, RotateCcw, LayoutDashboard, Loader2 } from 'lucide-react';
import { getInterviewDetails } from '../services/api';

const Results = () => {
    const { id } = useParams();
    const [interview, setInterview] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInterview();
    }, [id]);

    const fetchInterview = async () => {
        try {
            const response = await getInterviewDetails(id);
            setInterview(response.data);
        } catch (error) {
            console.error("Failed to fetch interview:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}><Loader2 className="animate-spin" size={40} /></div>;
    if (!interview) return <div>Interview error.</div>;

    const getScoreColor = (score) => {
        if (score >= 8) return '#22c55e';
        if (score >= 5) return '#eab308';
        return '#ef4444';
    };

    return (
        <div className="fade-in" style={{ maxWidth: '900px', margin: '20px auto' }}>
            <div className="glass card" style={{ padding: '40px', textAlign: 'center', marginBottom: '30px' }}>
                <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-muted)', marginBottom: '10px' }}>Interview Completed</h3>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{interview.role} - {interview.difficulty}</h1>
                
                <div style={{ display: 'inline-block', position: 'relative', margin: '20px 0' }}>
                    <svg width="150" height="150" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--glass-border)" strokeWidth="8" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary)" strokeWidth="8" strokeDasharray={`${interview.overallScore * 10 * 2.82} 282`} transform="rotate(-90 50 50)" style={{ transition: 'stroke-dasharray 1s ease-out' }} />
                    </svg>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                        <h2 style={{ fontSize: '2.2rem' }}>{Math.round(interview.overallScore * 10) / 10}</h2>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>out of 10</p>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
                    <Link to="/" className="btn btn-primary"><RotateCcw size={18} /> New Interview</Link>
                    <Link to="/dashboard" className="btn btn-outline"><LayoutDashboard size={18} /> Dashboard</Link>
                </div>
            </div>

            <h2 style={{ marginBottom: '20px' }}>Detailed Feedback</h2>

            {interview.questions.map((q, i) => (
                <div key={i} className="glass card" style={{ padding: '30px', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Question {i + 1}</h4>
                            <h3 style={{ fontSize: '1.2rem' }}>{q.questionText}</h3>
                        </div>
                        <div style={{ background: `${getScoreColor(q.score)}20`, color: getScoreColor(q.score), padding: '8px 16px', borderRadius: '10px', fontWeight: 'bold' }}>
                            Score: {q.score}/10
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #ef4444' }}>
                            <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', marginBottom: '10px' }}>
                                <AlertCircle size={16} /> Feedback
                            </h5>
                            <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>{q.feedback}</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #22c55e' }}>
                            <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#22c55e', marginBottom: '10px' }}>
                                <CheckCircle size={16} /> Improved Answer
                            </h5>
                            <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>{q.improvedAnswer}</p>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px', padding: '15px', background: 'var(--bg-card)', borderRadius: '10px' }}>
                        <h5 style={{ marginBottom: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Your Answer</h5>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{q.userAnswer}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Results;
