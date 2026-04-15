import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="glass-panel" style={{ padding: '64px', textAlign: 'center', maxWidth: '500px' }}>
                <AlertTriangle size={80} style={{ color: 'var(--error)', marginBottom: '24px', filter: 'drop-shadow(0 0 20px rgba(255, 51, 102, 0.4))' }} />
                
                <h2 className="neon-text-blue" style={{ fontSize: '48px', marginBottom: '16px' }}>404</h2>
                <h3 style={{ marginBottom: '24px', color: 'var(--text-heading)' }}>Sector Not Found</h3>
                
                <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
                    The system coordinates you provided do not exist in the current database. The sector may have been quarantined or deleted.
                </p>

                <Link to="/" className="cyber-btn" style={{ textDecoration: 'none' }}>
                    <ArrowLeft size={18} />
                    Return to Nexus
                </Link>
            </div>
        </div>
    );
}