import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { LayoutDashboard, Home, LogIn, LogOut, Hexagon } from "lucide-react";

export default function Navigation() {
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Hexagon className="icon" size={32} />
                <span className="neon-text-gold">Vantage</span>
            </div>

            <nav className="nav-links">
                <NavLink 
                    to="/" 
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    end
                >
                    <Home className="nav-icon" />
                    <span>Home</span>
                </NavLink>
                
                <NavLink 
                    to="/dashboard" 
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <LayoutDashboard className="nav-icon" />
                    <span>Dashboard</span>
                </NavLink>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                {!user ? (
                    <NavLink 
                        to="/login" 
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <LogIn className="nav-icon" />
                        <span>Login</span>
                    </NavLink>
                ) : (
                    <button 
                        onClick={logout} 
                        className="nav-item" 
                        style={{ width: '100%', textAlign: 'left', cursor: 'pointer', background: 'transparent' }}
                    >
                        <LogOut className="nav-icon" style={{ color: 'var(--error, #ff3366)' }} />
                        <span style={{ color: 'var(--error, #ff3366)' }}>Logout</span>
                    </button>
                )}
            </div>
        </aside>
    );
}