import { useAuth } from "../contexts/AuthContext";
import ThemeToggleButton from "../components/ThemeToggleButton";
import ItemList from "../components/ItemList";
import useFetch from "../hooks/useFetch";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { Activity, Users, Zap, TrendingUp } from "lucide-react";

export default function DashboardPage() {
    const { user } = useAuth();
    const { data: items, loading, error } = useFetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    useDocumentTitle("Dashboard | Vantage");

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Vantage Command Center</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
                        Welcome back, <span className="neon-text-gold" style={{ fontWeight: 600 }}>{user?.name || "Operative"}</span>. System status is nominal.
                    </p>
                </div>
                <ThemeToggleButton />
            </div>

            <div className="stats-grid">
                <div className="glass-panel stat-card">
                    <div className="stat-header">
                        <span>Active Nodes</span>
                        <div className="stat-icon-wrapper icon-blue">
                            <Activity size={20} />
                        </div>
                    </div>
                    <div className="stat-value neon-text-blue">1,024</div>
                </div>
                
                <div className="glass-panel stat-card">
                    <div className="stat-header">
                        <span>Personnel</span>
                        <div className="stat-icon-wrapper icon-gold">
                            <Users size={20} />
                        </div>
                    </div>
                    <div className="stat-value neon-text-gold">342</div>
                </div>

                <div className="glass-panel stat-card">
                    <div className="stat-header">
                        <span>Energy Output</span>
                        <div className="stat-icon-wrapper icon-blue">
                            <Zap size={20} />
                        </div>
                    </div>
                    <div className="stat-value">98.2%</div>
                </div>

                <div className="glass-panel stat-card">
                    <div className="stat-header">
                        <span>Efficiency</span>
                        <div className="stat-icon-wrapper icon-gold">
                            <TrendingUp size={20} />
                        </div>
                    </div>
                    <div className="stat-value">+14.5%</div>
                </div>
            </div>

            <div className="content-grid">
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <div className="panel-header">
                        <Activity className="neon-text-blue" size={24} />
                        <h2 style={{ margin: 0 }}>Recent Activity Logs</h2>
                    </div>
                    
                    {loading && <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>Intercepting data packets...</div>}
                    {error && <div style={{ color: 'var(--error)', padding: '20px' }}>Connection Terminated: {error}</div>}
                    
                    {items && (
                        <div className="item-list">
                            <ItemList items={items} />
                        </div>
                    )}
                </div>

                <div className="glass-panel" style={{ padding: '24px', height: 'fit-content' }}>
                    <div className="panel-header">
                        <Zap className="neon-text-gold" size={24} />
                        <h2 style={{ margin: 0 }}>System Actions</h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <button className="cyber-btn cyber-btn-gold" style={{ width: '100%' }}>
                            Initialize Protocol
                        </button>
                        <button className="cyber-btn" style={{ width: '100%' }}>
                            Run Diagnostics
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}