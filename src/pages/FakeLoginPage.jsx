import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { Lock, Hexagon } from "lucide-react";

export default function FakeLoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    useDocumentTitle("Authentication | Vantage");

    const handleLogin = () => {
        login();
        navigate("/dashboard");
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '150px', height: '150px', background: 'var(--primary)', filter: 'blur(80px)', opacity: 0.3, zIndex: 0 }}></div>
                <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--accent)', filter: 'blur(80px)', opacity: 0.3, zIndex: 0 }}></div>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                        <Hexagon size={64} className="neon-text-gold" />
                    </div>
                    
                    <h2 style={{ marginBottom: '8px' }}>System Access</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Authentication required to access the Vantage terminal.</p>
                    
                    <button onClick={handleLogin} className="cyber-btn" style={{ width: '100%', padding: '16px' }}>
                        <Lock size={18} style={{ marginRight: '8px' }} />
                        Authenticate
                    </button>
                    
                    <p style={{ marginTop: '24px', fontSize: '12px', color: 'var(--text-muted)' }}>
                        Secure encrypted connection established.
                    </p>
                </div>
            </div>
        </div>
    );
}