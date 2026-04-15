import { Link } from "react-router-dom";
import ToggleText from "../components/ToggleText";
import PostList from "../components/PostList";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { Globe, ShieldAlert, Cpu } from "lucide-react";

export default function HomePage() {
    useDocumentTitle("Home | Vantage");

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Nexus Hub</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Public facing portal and system overview.</p>
                </div>
            </div>

            <div className="stats-grid" style={{ marginBottom: '40px' }}>
                <div className="glass-panel stat-card" style={{ textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                    <Globe size={48} className="neon-text-blue" />
                    <h3 style={{ margin: '16px 0 8px' }}>Global Network</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>All systems connected and running optimally.</p>
                </div>
                
                <div className="glass-panel stat-card" style={{ textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                    <ShieldAlert size={48} className="neon-text-gold" />
                    <h3 style={{ margin: '16px 0 8px' }}>Security Status</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Threat level zero. Firewalls updated.</p>
                </div>

                <div className="glass-panel stat-card" style={{ textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                    <Cpu size={48} className="neon-text-blue" />
                    <h3 style={{ margin: '16px 0 8px' }}>Core Engine</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Processing power at maximum capacity.</p>
                </div>
            </div>

            <div className="content-grid">
                <div className="glass-panel" style={{ padding: '32px' }}>
                    <div className="panel-header" style={{ marginBottom: '24px' }}>
                        <h2>Public Announcements</h2>
                    </div>
                    <PostList />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="glass-panel" style={{ padding: '32px' }}>
                        <div className="panel-header">
                            <h3>Test Dynamic Routing</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link to="/users/1" className="cyber-btn" style={{ width: '100%', textDecoration: 'none' }}>
                                Access User 1 Node
                            </Link>
                            <Link to="/users/2" className="cyber-btn cyber-btn-gold" style={{ width: '100%', textDecoration: 'none' }}>
                                Access User 2 Node
                            </Link>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '32px' }}>
                        <div className="panel-header">
                            <h3>Interactive Module</h3>
                        </div>
                        <ToggleText />
                    </div>
                </div>
            </div>
        </div>
    );
}