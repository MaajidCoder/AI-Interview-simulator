import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Award, ExternalLink, Loader2, TrendingUp, History } from 'lucide-react';
import { getHistory } from '../services/api';

const Dashboard = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await getHistory();
            setHistory(response.data);
        } catch (error) {
            console.error("Failed to fetch history:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}><Loader2 className="animate-spin" size={40} /></div>;

    const stats = {
        total: history.length,
        avgScore: history.length ? (history.reduce((sum, h) => sum + h.overallScore, 0) / history.length).toFixed(1) : 0,
        completed: history.filter(h => h.isCompleted).length
    };

    return (
        <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
                <div>
                    <h4 style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>Welcome Back</h4>
                    <h1 style={{ fontSize: '2.5rem' }}>Your Progress <span style={{ color: 'var(--primary)' }}>Hub</span></h1>
                </div>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div className="glass" style={{ padding: '15px 25px', borderRadius: '12px' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Interviews</p>
                        <h2 style={{ fontSize: '1.5rem' }}>{stats.total}</h2>
                    </div>
                    <div className="glass" style={{ padding: '15px 25px', borderRadius: '12px' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average Score</p>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>{stats.avgScore}/10</h2>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                <div>
                    <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <History size={24} /> Recent Interviews
                    </h2>
                    
                    {history.length === 0 ? (
                        <div className="glass card" style={{ textAlign: 'center', padding: '60px' }}>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>No interviews taken yet.</p>
                            <Link to="/" className="btn btn-primary">Take Your First Interview</Link>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {history.map((h) => (
                                <div key={h._id} className="glass card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'transform 0.2s' }}>
                                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                        <div style={{ width: '50px', height: '50px', background: 'var(--bg-card)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                            <Award size={24} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.1rem' }}>{h.role}</h3>
                                            <div style={{ display: 'flex', gap: '15px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {formatDate(h.createdAt)}</span>
                                                <span style={{ color: h.difficulty === 'Hard' ? '#ef4444' : (h.difficulty === 'Medium' ? '#eab308' : '#22c55e') }}>• {h.difficulty}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                                        <div style={{ textAlign: 'right' }}>
                                            <h4 style={{ fontSize: '1.2rem', color: h.overallScore >= 7 ? '#22c55e' : (h.overallScore >= 5 ? '#eab308' : '#ef4444') }}>
                                                {h.isCompleted ? `${Math.round(h.overallScore * 10) / 10}/10` : 'In Progress'}
                                            </h4>
                                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Final Score</p>
                                        </div>
                                        <Link to={h.isCompleted ? `/results/${h._id}` : `/interview/${h._id}`} className="btn btn-outline" style={{ padding: '8px' }}>
                                            <ExternalLink size={20} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <TrendingUp size={24} /> Performance
                    </h2>
                    <div className="glass card" style={{ padding: '25px' }}>
                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                                <span>Completion Rate</span>
                                <span>{history.length ? Math.round((stats.completed / stats.total) * 100) : 0}%</span>
                            </div>
                            <div style={{ height: '8px', background: 'var(--bg-dark)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ height: '100%', background: 'var(--primary)', width: `${history.length ? (stats.completed / stats.total) * 100 : 0}%` }} />
                            </div>
                        </div>

                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            Consistent practice is the key to mastering interviews. Try to take at least one interview every day for different roles.
                        </p>
                        
                        <div style={{ marginTop: '25px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ padding: '12px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '10px', color: '#22c55e', fontSize: '0.85rem' }}>
                                ✅ You're improving in React topics!
                            </div>
                            <div style={{ padding: '12px', background: 'rgba(234, 179, 8, 0.1)', borderRadius: '10px', color: '#eab308', fontSize: '0.85rem' }}>
                                💡 Focus on System Design next.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
