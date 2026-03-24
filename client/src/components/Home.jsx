import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Briefcase, BarChart3, Loader2 } from 'lucide-react';
import { startInterview } from '../services/api';

const Home = () => {
    const [role, setRole] = useState('');
    const [difficulty, setDifficulty] = useState('Medium');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleStart = async (e) => {
        e.preventDefault();
        if (!role) return;
        
        setLoading(true);
        try {
            const response = await startInterview({ role, difficulty });
            navigate(`/interview/${response.data._id}`);
        } catch (error) {
            const errorMsg = error.response?.data?.message || error.response?.data?.error || error.message;
            console.error("Failed to start interview:", error.response?.data || error);
            alert(`Failed: ${errorMsg}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fade-in" style={{ maxWidth: '600px', margin: '40px auto' }}>
            <div className="glass card" style={{ textAlign: 'center' }}>
                <h1 style={{ marginBottom: '10px', fontSize: '2.5rem' }}>Ace Your Next <span style={{ color: 'var(--primary)' }}>Interview</span></h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
                    Simulate a real-time interview with AI-powered questions and get instant feedback.
                </p>

                <form onSubmit={handleStart} style={{ textAlign: 'left' }}>
                    <div className="input-group">
                        <label className="input-label">Job Role / Position</label>
                        <div style={{ position: 'relative' }}>
                            <Briefcase size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input 
                                type="text" 
                                className="input-field" 
                                placeholder="e.g. MERN Stack Developer" 
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                style={{ paddingLeft: '45px' }}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Difficulty Level</label>
                        <div style={{ position: 'relative' }}>
                            <BarChart3 size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <select 
                                className="input-field" 
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                                style={{ paddingLeft: '45px', appearance: 'none' }}
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }} disabled={loading}>
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <><Play size={20} /> Start Simulation</>}
                    </button>
                </form>
            </div>
            
            <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {[
                    { label: 'AI Powered', desc: 'Smarter questions tailored to your role' },
                    { label: 'Instant Feedback', desc: 'Detailed report with score and improvements' },
                    { label: 'Progress Tracking', desc: 'Monitor your performance over time' }
                ].map((feature, i) => (
                    <div key={i} className="glass" style={{ padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
                        <h4 style={{ marginBottom: '8px' }}>{feature.label}</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
