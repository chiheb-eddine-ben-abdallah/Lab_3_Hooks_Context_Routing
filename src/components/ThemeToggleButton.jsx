import { useTheme } from "../contexts/ThemeContext";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggleButton() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button 
            onClick={toggleTheme} 
            className="glass-panel"
            style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '10px',
                borderRadius: '50%',
                width: '45px',
                height: '45px',
                color: theme === 'light' ? 'var(--accent)' : 'var(--primary)',
            }}
            title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
        >
            {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
        </button>
    );
}