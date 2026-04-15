import { useParams, Link } from "react-router-dom";
import { User, ArrowLeft, Shield } from "lucide-react";

export default function UserDetailPage() {
    const { id } = useParams();

    return (
        <div className="animate-fade-in">
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                <ArrowLeft size={16} /> Back to Nexus
            </Link>

            <div className="glass-panel" style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                    <div style={{ padding: '24px', background: 'var(--primary-bg)', borderRadius: '50%', color: 'var(--primary)', border: '2px solid var(--primary-border)' }}>
                        <User size={64} />
                    </div>
                </div>
                
                <h2 className="neon-text-blue" style={{ fontSize: '32px', marginBottom: '8px' }}>User ID: {id}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '18px', marginBottom: '32px' }}>Clearance Level: Alpha</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', textAlign: 'left' }}>
                    <div style={{ background: 'var(--card-hover)', padding: '16px', borderRadius: '8px' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase' }}>Alias</p>
                        <p style={{ fontWeight: '600', color: 'var(--text-heading)' }}>Operative {id}</p>
                    </div>
                    <div style={{ background: 'var(--card-hover)', padding: '16px', borderRadius: '8px' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase' }}>Status</p>
                        <p style={{ fontWeight: '600', color: 'var(--accent)' }}><Shield size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }}/> Active</p>
                    </div>
                </div>
            </div>
        </div>
    );
}