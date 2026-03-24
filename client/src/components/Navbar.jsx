import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, LayoutDashboard, Home as HomeIcon } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="glass" style={{ margin: '20px', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: '20px', zIndex: 100 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                    <Terminal size={24} color="white" />
                </div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
                    AI <span style={{ color: 'var(--primary)' }}>Interview</span>
                </h2>
            </Link>

            <div style={{ display: 'flex', gap: '20px' }}>
                <Link to="/" className="btn btn-outline" style={{ padding: '8px 16px' }}>
                    <HomeIcon size={18} /> Home
                </Link>
                <Link to="/dashboard" className="btn btn-outline" style={{ padding: '8px 16px' }}>
                    <LayoutDashboard size={18} /> Dashboard
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
